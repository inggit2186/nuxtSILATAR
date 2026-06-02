<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Kelola User</h1>
        <p class="text-gray-500 text-sm mt-1">Kelola data pengguna sistem</p>
      </div>
      <UiButton @click="openForm" icon="heroicons:plus">
        Tambah User
      </UiButton>
    </div>

    <!-- Filters -->
    <UiCard>
      <div class="flex flex-wrap gap-4 items-center">
        <div class="flex-1 min-w-[200px]">
          <UiInput
            v-model="filters.search"
            placeholder="Cari nama, email, atau NIP..."
            prefix-icon="heroicons:magnifying-glass"
          />
        </div>
        <UiSelect
          v-model="filters.role"
          :options="roleOptions"
          placeholder="Filter Role"
          class="w-40"
        />
        <UiSelect
          v-model="filters.status"
          :options="statusOptions"
          placeholder="Filter Status"
          class="w-40"
        />
        <UiSelect
          v-model="filters.institution"
          :options="institutionOptions"
          placeholder="Filter Madrasah"
          class="w-48"
        />
      </div>
    </UiCard>

    <!-- Users Table -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">User</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">NIP</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Unit Kerja</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Role</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in filteredUsers"
              :key="user.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span class="text-primary-600 font-semibold">{{ user.initials }}</span>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900">{{ user.name }}</p>
                    <p class="text-sm text-gray-500">{{ user.email }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4 font-mono text-sm">{{ user.nip }}</td>
              <td class="py-3 px-4 text-sm">{{ user.institution }}</td>
              <td class="py-3 px-4">
                <span class="inline-flex px-2 py-1 rounded-full text-xs font-medium" :class="roleClass(user.role)">
                  {{ user.role }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span class="inline-flex px-2 py-1 rounded-full text-xs font-medium" :class="user.active ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-600'">
                  {{ user.active ? 'Aktif' : 'Nonaktif' }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button @click="viewUser(user)" class="p-2 text-gray-400 hover:text-primary-600" title="Detail">
                    <Icon name="heroicons:eye" class="w-5 h-5" />
                  </button>
                  <button @click="editUser(user)" class="p-2 text-gray-400 hover:text-warning-600" title="Edit">
                    <Icon name="heroicons:pencil" class="w-5 h-5" />
                  </button>
                  <button @click="deleteUser(user.id)" class="p-2 text-gray-400 hover:text-danger-600" title="Hapus">
                    <Icon name="heroicons:trash" class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Pagination -->
        <div class="flex justify-between items-center mt-4 pt-4 border-t">
          <p class="text-sm text-gray-500">Menampilkan 1-10 dari {{ users.length }} user</p>
          <div class="flex gap-1">
            <button class="px-3 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">Prev</button>
            <button class="px-3 py-1 rounded bg-primary-500 text-white">1</button>
            <button class="px-3 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">2</button>
            <button class="px-3 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">3</button>
            <button class="px-3 py-1 rounded bg-gray-100 text-gray-600 hover:bg-gray-200">Next</button>
          </div>
        </div>
      </div>
    </UiCard>

    <!-- Form Modal -->
    <UiModal v-model="showModal" :title="isEditing ? 'Edit User' : 'Tambah User Baru'" size="lg">
      <form @submit.prevent="saveUser" class="space-y-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput v-model="form.name" label="Nama Lengkap" placeholder="Nama lengkap" :error="errors.name" required />
          <UiInput v-model="form.nip" label="NIP" placeholder="NIP" :error="errors.nip" required />
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput v-model="form.email" label="Email" type="email" placeholder="email@contoh.com" :error="errors.email" required />
          <UiInput v-model="form.phone" label="No. HP" placeholder="08xxxxxxxxxx" />
        </div>

        <UiSelect v-model="form.institution" label="Unit Kerja" :options="institutionOptions.slice(1)" placeholder="Pilih unit kerja" :error="errors.institution" required />

        <div class="grid sm:grid-cols-2 gap-4">
          <UiSelect v-model="form.role" label="Role" :options="roleOptions.slice(1)" placeholder="Pilih role" required />
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <label class="flex items-center gap-2 cursor-pointer">
              <input v-model="form.active" type="checkbox" class="w-4 h-4 rounded border-gray-300 text-primary-600" />
              <span class="text-sm">User aktif</span>
            </label>
          </div>
        </div>

        <div v-if="!isEditing" class="grid sm:grid-cols-2 gap-4">
          <UiInput v-model="form.password" label="Password" type="password" placeholder="Min. 8 karakter" :error="errors.password" required />
          <UiInput v-model="form.password_confirmation" label="Konfirmasi Password" type="password" placeholder="Ulangi password" :error="errors.password_confirmation" required />
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" type="button" @click="showModal = false">Batal</UiButton>
          <UiButton type="submit" :loading="saving">{{ isEditing ? 'Simpan' : 'Tambah User' }}</UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Modal -->
    <UiModal v-model="showViewModal" title="Detail User" size="md">
      <div v-if="selectedUser" class="space-y-4">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
            <span class="text-primary-600 font-bold text-xl">{{ selectedUser.initials }}</span>
          </div>
          <div>
            <h3 class="text-lg font-semibold">{{ selectedUser.name }}</h3>
            <p class="text-gray-500">{{ selectedUser.email }}</p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div><label class="text-xs text-gray-500">NIP</label><p class="font-medium">{{ selectedUser.nip }}</p></div>
          <div><label class="text-xs text-gray-500">Unit Kerja</label><p class="font-medium">{{ selectedUser.institution }}</p></div>
          <div><label class="text-xs text-gray-500">Role</label><span class="inline-flex px-2 py-1 rounded-full text-xs font-medium" :class="roleClass(selectedUser.role)">{{ selectedUser.role }}</span></div>
          <div><label class="text-xs text-gray-500">Status</label><span class="inline-flex px-2 py-1 rounded-full text-xs font-medium" :class="selectedUser.active ? 'bg-success-100 text-success-700' : 'bg-gray-100 text-gray-600'">{{ selectedUser.active ? 'Aktif' : 'Nonaktif' }}</span></div>
        </div>
        <div><label class="text-xs text-gray-500">Terdaftar</label><p class="text-sm">{{ selectedUser.created_at }}</p></div>
      </div>
      <template #footer><UiButton variant="outline" @click="showViewModal = false">Tutup</UiButton></template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const toast = useToast()

interface User {
  id: number
  name: string
  email: string
  nip: string
  phone?: string
  institution: string
  role: string
  active: boolean
  initials: string
  created_at: string
}

const showModal = ref(false)
const showViewModal = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const selectedUser = ref<User | null>(null)

const filters = ref({ search: '', role: '', status: '', institution: '' })

const form = ref({
  name: '', email: '', nip: '', phone: '', institution: '', role: '', password: '', password_confirmation: '', active: true,
})

const errors = ref({ name: '', email: '', nip: '', institution: '', password: '', password_confirmation: '' })

const roleOptions = [
  { label: 'Semua Role', value: '' },
  { label: 'Admin', value: 'Admin' },
  { label: 'Kepala Kantor', value: 'Kepala Kantor' },
  { label: 'Kasubag', value: 'Kasubag' },
  { label: 'Kasi', value: 'Kasi' },
  { label: 'Staff', value: 'Staff' },
  { label: 'User', value: 'User' },
]

const statusOptions = [
  { label: 'Semua Status', value: '' },
  { label: 'Aktif', value: 'active' },
  { label: 'Nonaktif', value: 'inactive' },
]

const institutionOptions = [
  { label: 'Semua Unit Kerja', value: '' },
  { label: 'Kantor Kemenag', value: 'Kantor' },
  { label: 'MTsN 1 Tanah Datar', value: 'MTsN 1' },
  { label: 'MTsN 2 Tanah Datar', value: 'MTsN 2' },
  { label: 'MAN 1 Tanah Datar', value: 'MAN 1' },
  { label: 'MAN 2 Tanah Datar', value: 'MAN 2' },
]

const users = ref<User[]>([
  { id: 1, name: 'Drs. H. Muslim, M.Si', email: 'muslim@kemenag.id', nip: '196501011993011001', institution: 'Kantor', role: 'Admin', active: true, initials: 'MH', created_at: '15 Jan 2024' },
  { id: 2, name: 'H. Abbas, S.Ag, M.M', email: 'abbas@kemenag.id', nip: '197001011995011001', institution: 'Kantor', role: 'Kasubag', active: true, initials: 'HA', created_at: '12 Jan 2024' },
  { id: 3, name: 'Drs. H. Anwar', email: 'anwar@kemenag.id', nip: '197201011997011001', institution: 'Kantor', role: 'Kasi', active: true, initials: 'DA', created_at: '10 Jan 2024' },
  { id: 4, name: 'Hj. Nurhayati, S.Pd', email: 'nurhayati@kemenag.id', nip: '197501012000011001', institution: 'Kantor', role: 'Kasi', active: true, initials: 'HN', created_at: '8 Jan 2024' },
  { id: 5, name: 'Ahmad Dahlan', email: 'ahmad@mtn1.sch.id', nip: '198001012002011001', institution: 'MTsN 1', role: 'Staff', active: true, initials: 'AD', created_at: '5 Jan 2024' },
])

const filteredUsers = computed(() => {
  let result = users.value
  if (filters.value.search) {
    const s = filters.value.search.toLowerCase()
    result = result.filter(u => u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s) || u.nip.includes(s))
  }
  if (filters.value.role) result = result.filter(u => u.role === filters.value.role)
  if (filters.value.status) result = result.filter(u => (filters.value.status === 'active') === u.active)
  if (filters.value.institution) result = result.filter(u => u.institution === filters.value.institution)
  return result
})

const roleClass = (role: string) => {
  const classes: Record<string, string> = { Admin: 'bg-danger-100 text-danger-700', 'Kepala Kantor': 'bg-primary-100 text-primary-700', Kasubag: 'bg-warning-100 text-warning-700', Kasi: 'bg-info-100 text-info-700', Staff: 'bg-gray-100 text-gray-700', User: 'bg-gray-50 text-gray-500' }
  return classes[role] || ''
}

const openForm = () => {
  isEditing.value = false
  form.value = { name: '', email: '', nip: '', phone: '', institution: '', role: '', password: '', password_confirmation: '', active: true }
  errors.value = { name: '', email: '', nip: '', institution: '', password: '', password_confirmation: '' }
  showModal.value = true
}

const editUser = (user: User) => {
  isEditing.value = true
  selectedUser.value = user
  form.value = { name: user.name, email: user.email, nip: user.nip, phone: user.phone || '', institution: user.institution, role: user.role, password: '', password_confirmation: '', active: user.active }
  showModal.value = true
}

const viewUser = (user: User) => { selectedUser.value = user; showViewModal.value = true }

const deleteUser = async (id: number) => {
  if (!confirm('Yakin ingin menghapus user ini?')) return
  users.value = users.value.filter(u => u.id !== id)
  toast.success('User berhasil dihapus')
}

const saveUser = async () => {
  errors.value = { name: '', email: '', nip: '', institution: '', password: '', password_confirmation: '' }
  let valid = true
  if (!form.value.name.trim()) { errors.value.name = 'Nama wajib diisi'; valid = false }
  if (!form.value.email.trim()) { errors.value.email = 'Email wajib diisi'; valid = false }
  if (!form.value.nip.trim()) { errors.value.nip = 'NIP wajib diisi'; valid = false }
  if (!form.value.institution) { errors.value.institution = 'Unit kerja wajib dipilih'; valid = false }
  if (!isEditing.value) {
    if (!form.value.password) { errors.value.password = 'Password wajib diisi'; valid = false }
    else if (form.value.password.length < 8) { errors.value.password = 'Password minimal 8 karakter'; valid = false }
    if (form.value.password !== form.value.password_confirmation) { errors.value.password_confirmation = 'Password tidak cocok'; valid = false }
  }
  if (!valid) return

  saving.value = true
  try {
    await new Promise(r => setTimeout(r, 500))
    if (isEditing.value && selectedUser.value) {
      const i = users.value.findIndex(u => u.id === selectedUser.value!.id)
      if (i > -1) users.value[i] = { ...users.value[i], ...form.value, initials: form.value.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() }
      toast.success('User berhasil diperbarui')
    } else {
      users.value.unshift({
        id: Math.max(...users.value.map(u => u.id)) + 1,
        ...form.value,
        initials: form.value.name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase(),
        created_at: new Date().toLocaleDateString('id-ID'),
      })
      toast.success('User berhasil ditambahkan')
    }
    showModal.value = false
  } catch {
    toast.error('Gagal menyimpan user')
  } finally {
    saving.value = false
  }
}
</script>