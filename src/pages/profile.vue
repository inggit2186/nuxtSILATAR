<template>
  <div class="space-y-6">
    <!-- Profile Header -->
    <UiCard>
      <div class="flex flex-col sm:flex-row items-center gap-6">
        <!-- Avatar -->
        <div class="relative">
          <div class="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center overflow-hidden">
            <img
              v-if="user?.avatar"
              :src="user.avatar"
              :alt="user.name"
              class="w-full h-full object-cover"
            />
            <span v-else class="text-primary-600 font-bold text-3xl">
              {{ userInitials }}
            </span>
          </div>
          <button class="absolute bottom-0 right-0 w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
            <Icon name="heroicons:camera" class="w-4 h-4" />
          </button>
        </div>

        <!-- Info -->
        <div class="text-center sm:text-left flex-1">
          <h2 class="text-2xl font-bold text-gray-900">{{ user?.name }}</h2>
          <p class="text-gray-500">{{ user?.email }}</p>
          <div class="flex flex-wrap justify-center sm:justify-start gap-2 mt-2">
            <span class="badge badge-primary">{{ user?.nip || 'NIP belum diatur' }}</span>
            <span v-if="user?.role" class="badge badge-secondary capitalize">{{ user.role }}</span>
            <span v-if="user?.dept" class="badge badge-outline">{{ user.dept.nama }}</span>
          </div>
        </div>
      </div>
    </UiCard>

    <!-- Tabs -->
    <div class="border-b border-gray-200">
      <nav class="flex gap-6">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="pb-3 px-1 border-b-2 font-medium text-sm transition-colors"
          :class="activeTab === tab.id
            ? 'border-primary-500 text-primary-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'"
        >
          {{ tab.label }}
        </button>
      </nav>
    </div>

    <!-- Tab Content -->
    <div v-if="activeTab === 'profile'">
      <UiCard title="Informasi Profil">
        <form @submit.prevent="handleUpdateProfile" class="space-y-4">
          <div class="grid md:grid-cols-2 gap-4">
            <UiInput
              v-model="form.name"
              label="Nama Lengkap"
              placeholder="Nama lengkap"
              :error="errors.name"
            />

            <UiInput
              v-model="form.nip"
              label="NIP"
              placeholder="NIP"
              :error="errors.nip"
            />
          </div>

          <UiInput
            v-model="form.email"
            label="Email"
            type="email"
            placeholder="Email"
            :error="errors.email"
          />

          <UiInput
            v-model="form.no_hp"
            label="Nomor HP"
            placeholder="08xxxxxxxxxx"
            :error="errors.no_hp"
          />

          <UiInput
            v-model="form.alamat"
            label="Alamat"
            placeholder="Alamat lengkap"
            :error="errors.alamat"
          />

          <div class="flex justify-end">
            <UiButton type="submit" :loading="saving">
              Simpan Perubahan
            </UiButton>
          </div>
        </form>
      </UiCard>
    </div>

    <div v-if="activeTab === 'password'">
      <UiCard title="Ubah Password">
        <form @submit.prevent="handleChangePassword" class="space-y-4 max-w-md">
          <UiInput
            v-model="passwordForm.current_password"
            label="Password Lama"
            type="password"
            placeholder="Masukkan password lama"
            :error="passwordErrors.current_password"
          />

          <UiInput
            v-model="passwordForm.new_password"
            label="Password Baru"
            type="password"
            placeholder="Minimal 8 karakter"
            :error="passwordErrors.new_password"
          />

          <UiInput
            v-model="passwordForm.new_password_confirmation"
            label="Konfirmasi Password Baru"
            type="password"
            placeholder="Ulangi password baru"
            :error="passwordErrors.new_password_confirmation"
          />

          <div class="flex justify-end">
            <UiButton type="submit" :loading="changingPassword">
              Ubah Password
            </UiButton>
          </div>
        </form>
      </UiCard>
    </div>

    <div v-if="activeTab === 'notifications'">
      <UiCard title="Preferensi Notifikasi">
        <div class="space-y-4">
          <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 class="font-medium text-gray-900">Notifikasi Email</h4>
              <p class="text-sm text-gray-500">Terima notifikasi via email</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input
                v-model="notifications.email"
                type="checkbox"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 class="font-medium text-gray-900">Notifikasi Push</h4>
              <p class="text-sm text-gray-500">Terima notifikasi push di browser</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input
                v-model="notifications.push"
                type="checkbox"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 class="font-medium text-gray-900">Pengingat Kinerja Harian</h4>
              <p class="text-sm text-gray-500">Ingatkan untuk mengisi kinerja harian</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input
                v-model="notifications.kinerja_reminder"
                type="checkbox"
                class="sr-only peer"
              />
              <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </UiCard>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
})

const route = useRoute()
const { user } = useAuth()
const toast = useToast()

const activeTab = ref((route.query.tab as string) || 'profile')
const saving = ref(false)
const changingPassword = ref(false)

const tabs = [
  { id: 'profile', label: 'Profil' },
  { id: 'password', label: 'Password' },
  { id: 'notifications', label: 'Notifikasi' },
]

const form = ref({
  name: user.value?.name || '',
  nip: user.value?.nip || '',
  email: user.value?.email || '',
  no_hp: '',
  alamat: '',
})

const errors = ref({
  name: '',
  nip: '',
  email: '',
  no_hp: '',
  alamat: '',
})

const passwordForm = ref({
  current_password: '',
  new_password: '',
  new_password_confirmation: '',
})

const passwordErrors = ref({
  current_password: '',
  new_password: '',
  new_password_confirmation: '',
})

const notifications = ref({
  email: true,
  push: true,
  kinerja_reminder: false,
})

const userInitials = computed(() => {
  if (!user.value?.name) return 'U'
  return user.value.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
})

const handleUpdateProfile = async () => {
  errors.value = { name: '', nip: '', email: '', no_hp: '', alamat: '' }
  saving.value = true

  try {
    const api = useApi()
    const response = await api.put('/user', form.value)

    if (response.success) {
      const authStore = useAuthStore()
      authStore.updateUser(response.data)

      toast.success('Profil berhasil diperbarui')
    } else {
      toast.error('Gagal memperbarui profil', response.message)

      if (response.errors) {
        Object.assign(errors.value, response.errors)
      }
    }
  } catch (error) {
    toast.error('Terjadi kesalahan')
  } finally {
    saving.value = false
  }
}

const handleChangePassword = async () => {
  passwordErrors.value = { current_password: '', new_password: '', new_password_confirmation: '' }

  if (passwordForm.value.new_password !== passwordForm.value.new_password_confirmation) {
    passwordErrors.value.new_password_confirmation = 'Password tidak cocok'
    return
  }

  if (passwordForm.value.new_password.length < 8) {
    passwordErrors.value.new_password = 'Password minimal 8 karakter'
    return
  }

  changingPassword.value = true

  try {
    const api = useApi()
    const response = await api.post('/change-password', passwordForm.value)

    if (response.success) {
      toast.success('Password berhasil diubah')
      passwordForm.value = { current_password: '', new_password: '', new_password_confirmation: '' }
    } else {
      toast.error('Gagal mengubah password', response.message)

      if (response.errors) {
        Object.assign(passwordErrors.value, response.errors)
      }
    }
  } catch (error) {
    toast.error('Terjadi kesalahan')
  } finally {
    changingPassword.value = false
  }
}
</script>
