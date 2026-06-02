<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Kelola Madrasah</h1>
        <p class="text-gray-500 text-sm mt-1">Kelola data satuan kerja madrasah</p>
      </div>
      <UiButton @click="openForm" icon="heroicons:plus">Tambah Madrasah</UiButton>
    </div>

    <!-- Filters -->
    <UiCard>
      <div class="flex flex-wrap gap-4 items-center">
        <UiInput v-model="filters.search" placeholder="Cari nama madrasah..." prefix-icon="heroicons:magnifying-glass" class="flex-1 min-w-[200px]" />
        <UiSelect v-model="filters.type" :options="typeOptions" placeholder="Filter Jenis" class="w-40" />
      </div>
    </UiCard>

    <!-- Madrasah Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <UiCard v-for="madrasah in filteredMadrasah" :key="madrasah.id" hover class="cursor-pointer" @click="viewMadrasah(madrasah)">
        <div class="flex items-start gap-4">
          <div class="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0" :class="madrasah.bgColor">
            <Icon :name="madrasah.type === 'MAN' ? 'heroicons:academic-cap' : 'heroicons:book-open'" class="w-7 h-7" :class="madrasah.iconColor" />
          </div>
          <div class="flex-1">
            <h3 class="font-semibold text-gray-900">{{ madrasah.name }}</h3>
            <p class="text-sm text-gray-500">{{ madrasah.type }}</p>
            <div class="flex items-center gap-4 mt-2 text-xs text-gray-400">
              <span>{{ madrasah.student_count }} Siswa</span>
              <span>{{ madrasah.teacher_count }} Guru</span>
            </div>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t flex justify-between items-center text-sm">
          <span class="text-gray-500">NPSN: {{ madrasah.npsn }}</span>
          <span class="px-2 py-0.5 rounded-full text-xs" :class="madrasah.statusClass">{{ madrasah.status }}</span>
        </div>
      </UiCard>
    </div>

    <!-- Form Modal -->
    <UiModal v-model="showModal" :title="isEditing ? 'Edit Madrasah' : 'Tambah Madrasah Baru'" size="lg">
      <form @submit.prevent="saveMadrasah" class="space-y-4">
        <UiInput v-model="form.name" label="Nama Madrasah" placeholder="Nama lengkap" :error="errors.name" required />
        <div class="grid sm:grid-cols-2 gap-4">
          <UiSelect v-model="form.type" label="Jenis" :options="typeOptions.slice(1)" placeholder="Pilih jenis" :error="errors.type" required />
          <UiInput v-model="form.npsn" label="NPSN" placeholder="8 digit NPSN" :error="errors.npsn" required />
        </div>
        <UiInput v-model="form.address" label="Alamat" placeholder="Alamat lengkap" :error="errors.address" required />
        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput v-model="form.head" label="Kepala Madrasah" placeholder="Nama kepala" />
          <UiInput v-model="form.phone" label="Telepon" placeholder="08xxxxxxxxxx" />
        </div>
        <UiInput v-model="form.email" label="Email" type="email" placeholder="email@madrasah.sch.id" />
        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput v-model="form.student_count" label="Jumlah Siswa" type="number" placeholder="0" />
          <UiInput v-model="form.teacher_count" label="Jumlah Guru" type="number" placeholder="0" />
        </div>
        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" type="button" @click="showModal = false">Batal</UiButton>
          <UiButton type="submit" :loading="saving">{{ isEditing ? 'Simpan' : 'Tambah' }}</UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Modal -->
    <UiModal v-model="showViewModal" :title="selectedMadrasah?.name || ''" size="lg">
      <div v-if="selectedMadrasah" class="space-y-4">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-xl flex items-center justify-center" :class="selectedMadrasah.bgColor">
            <Icon :name="selectedMadrasah.type === 'MAN' ? 'heroicons:academic-cap' : 'heroicons:book-open'" class="w-8 h-8" :class="selectedMadrasah.iconColor" />
          </div>
          <div>
            <h3 class="text-xl font-bold">{{ selectedMadrasah.name }}</h3>
            <p class="text-gray-500">{{ selectedMadrasah.type }} | NPSN: {{ selectedMadrasah.npsn }}</p>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div class="p-4 bg-gray-50 rounded-lg"><label class="text-xs text-gray-500">Alamat</label><p class="font-medium mt-1">{{ selectedMadrasah.address }}</p></div>
          <div class="p-4 bg-gray-50 rounded-lg"><label class="text-xs text-gray-500">Telepon</label><p class="font-medium mt-1">{{ selectedMadrasah.phone }}</p></div>
          <div class="p-4 bg-gray-50 rounded-lg"><label class="text-xs text-gray-500">Kepala Madrasah</label><p class="font-medium mt-1">{{ selectedMadrasah.head }}</p></div>
          <div class="p-4 bg-gray-50 rounded-lg"><label class="text-xs text-gray-500">Email</label><p class="font-medium mt-1">{{ selectedMadrasah.email }}</p></div>
        </div>
        <div class="grid grid-cols-3 gap-4 text-center">
          <div class="p-4 bg-primary-50 rounded-lg"><div class="text-2xl font-bold text-primary-600">{{ selectedMadrasah.student_count }}</div><div class="text-xs text-gray-500">Siswa</div></div>
          <div class="p-4 bg-success-50 rounded-lg"><div class="text-2xl font-bold text-success-600">{{ selectedMadrasah.teacher_count }}</div><div class="text-xs text-gray-500">Guru</div></div>
          <div class="p-4 bg-warning-50 rounded-lg"><div class="text-2xl font-bold text-warning-600">{{ selectedMadrasah.student_count + selectedMadrasah.teacher_count }}</div><div class="text-xs text-gray-500">Total</div></div>
        </div>
      </div>
      <template #footer>
        <UiButton variant="outline" @click="showViewModal = false">Tutup</UiButton>
        <UiButton @click="editMadrasah(selectedMadrasah!)">Edit</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const toast = useToast()
const showModal = ref(false)
const showViewModal = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const selectedMadrasah = ref<any>(null)

const filters = ref({ search: '', type: '' })

const form = ref({ name: '', type: '', npsn: '', address: '', head: '', phone: '', email: '', student_count: '', teacher_count: '' })
const errors = ref({ name: '', type: '', npsn: '', address: '' })

const typeOptions = [
  { label: 'Semua Jenis', value: '' },
  { label: 'MAN', value: 'MAN' },
  { label: 'MTs', value: 'MTs' },
  { label: 'MIN', value: 'MIN' },
]

const madrasah = ref([
  { id: 1, name: 'MAN 1 Tanah Datar', type: 'MAN', npsn: '12345678', address: 'Jl. Raya Batusangkar No. 1', head: 'Drs. H. Mahmud', phone: '0752123456', email: 'man1@sch.id', student_count: 850, teacher_count: 65, status: 'Aktif', bgColor: 'bg-primary-100', iconColor: 'text-primary-600', statusClass: 'bg-success-100 text-success-700' },
  { id: 2, name: 'MAN 2 Tanah Datar', type: 'MAN', npsn: '12345679', address: 'Jl. Raya Payakumbuh Km 5', head: 'H. Hasan Basri, M.Pd', phone: '0752123457', email: 'man2@sch.id', student_count: 720, teacher_count: 55, status: 'Aktif', bgColor: 'bg-primary-100', iconColor: 'text-primary-600', statusClass: 'bg-success-100 text-success-700' },
  { id: 3, name: 'MTsN 1 Tanah Datar', type: 'MTs', npsn: '12345680', address: 'Jl. Nasional No. 23', head: 'Drs. Ibrahim', phone: '0752123458', email: 'mtsn1@sch.id', student_count: 920, teacher_count: 72, status: 'Aktif', bgColor: 'bg-success-100', iconColor: 'text-success-600', statusClass: 'bg-success-100 text-success-700' },
  { id: 4, name: 'MTsN 2 Tanah Datar', type: 'MTs', npsn: '12345681', address: 'Jl. Raya Limapuluah', head: 'Hj. Fatmah, S.Pd', phone: '0752123459', email: 'mtsn2@sch.id', student_count: 680, teacher_count: 48, status: 'Aktif', bgColor: 'bg-success-100', iconColor: 'text-success-600', statusClass: 'bg-success-100 text-success-700' },
  { id: 5, name: 'MIN 1 Tanah Datar', type: 'MIN', npsn: '12345682', address: 'Jl. Imam Bonjol No. 10', head: 'Ibu Rahmah, S.Pd.I', phone: '0752123460', email: 'min1@sch.id', student_count: 450, teacher_count: 35, status: 'Aktif', bgColor: 'bg-warning-100', iconColor: 'text-warning-600', statusClass: 'bg-success-100 text-success-700' },
])

const filteredMadrasah = computed(() => {
  let result = madrasah.value
  if (filters.value.search) { const s = filters.value.search.toLowerCase(); result = result.filter(m => m.name.toLowerCase().includes(s)) }
  if (filters.value.type) result = result.filter(m => m.type === filters.value.type)
  return result
})

const openForm = () => {
  isEditing.value = false
  form.value = { name: '', type: '', npsn: '', address: '', head: '', phone: '', email: '', student_count: '', teacher_count: '' }
  errors.value = { name: '', type: '', npsn: '', address: '' }
  showModal.value = true
}

const viewMadrasah = (m: any) => { selectedMadrasah.value = m; showViewModal.value = true }
const editMadrasah = (m: any) => { showViewModal.value = false; isEditing.value = true; form.value = { ...m }; showModal.value = true }

const saveMadrasah = async () => {
  errors.value = { name: '', type: '', npsn: '', address: '' }
  let valid = true
  if (!form.value.name.trim()) { errors.value.name = 'Nama wajib diisi'; valid = false }
  if (!form.value.type) { errors.value.type = 'Jenis wajib dipilih'; valid = false }
  if (!form.value.npsn.trim()) { errors.value.npsn = 'NPSN wajib diisi'; valid = false }
  if (!form.value.address.trim()) { errors.value.address = 'Alamat wajib diisi'; valid = false }
  if (!valid) return

  saving.value = true
  try {
    await new Promise(r => setTimeout(r, 500))
    if (isEditing.value) {
      const i = madrasah.value.findIndex(m => m.id === form.value.id)
      if (i > -1) madrasah.value[i] = { ...madrasah.value[i], ...form.value }
      toast.success('Madrasah berhasil diperbarui')
    } else {
      madrasah.value.unshift({ id: Math.max(...madrasah.value.map(m => m.id)) + 1, ...form.value, status: 'Aktif', bgColor: 'bg-primary-100', iconColor: 'text-primary-600', statusClass: 'bg-success-100 text-success-700' })
      toast.success('Madrasah berhasil ditambahkan')
    }
    showModal.value = false
  } catch { toast.error('Gagal menyimpan') } finally { saving.value = false }
}
</script>