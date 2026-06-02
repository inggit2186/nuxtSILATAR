<template>
  <div class="animate-fade-in">
    <h2 class="text-2xl font-bold text-center mb-2">Daftar Akun Baru</h2>
    <p class="text-gray-500 text-center mb-6">Lengkapi form di bawah untuk mendaftar</p>

    <form @submit.prevent="handleRegister" class="space-y-4">
      <!-- Nama Lengkap -->
      <UiInput
        v-model="form.name"
        label="Nama Lengkap"
        placeholder="Masukkan nama lengkap"
        prefix-icon="heroicons:user"
        :error="errors.name"
        required
      />

      <!-- NIP -->
      <UiInput
        v-model="form.nip"
        label="NIP"
        placeholder="Masukkan NIP"
        prefix-icon="heroicons:identification"
        :error="errors.nip"
        required
      />

      <!-- Email -->
      <UiInput
        v-model="form.email"
        label="Email"
        type="email"
        placeholder="nama@email.com"
        prefix-icon="heroicons:envelope"
        :error="errors.email"
        required
      />

      <!-- Unit Kerja -->
      <UiSelect
        v-model="form.unit_kerja"
        label="Unit Kerja"
        :options="unitKerjaOptions"
        placeholder="Pilih unit kerja"
        :error="errors.unit_kerja"
        required
      />

      <!-- Password -->
      <div class="relative">
        <UiInput
          v-model="form.password"
          label="Password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Minimal 8 karakter"
          :error="errors.password"
          required
        />
        <button
          type="button"
          @click="showPassword = !showPassword"
          class="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
        >
          <Icon :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'" class="w-5 h-5" />
        </button>
      </div>

      <!-- Konfirmasi Password -->
      <div class="relative">
        <UiInput
          v-model="form.password_confirmation"
          label="Konfirmasi Password"
          :type="showConfirm ? 'text' : 'password'"
          placeholder="Ulangi password"
          :error="errors.password_confirmation"
          required
        />
        <button
          type="button"
          @click="showConfirm = !showConfirm"
          class="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600"
        >
          <Icon :name="showConfirm ? 'heroicons:eye-slash' : 'heroicons:eye'" class="w-5 h-5" />
        </button>
      </div>

      <!-- Terms -->
      <div class="flex items-start gap-2">
        <input
          v-model="form.accept_terms"
          type="checkbox"
          id="terms"
          class="w-4 h-4 mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
        />
        <label for="terms" class="text-sm text-gray-600 cursor-pointer">
          Saya同意 dengan
          <a href="/terms" class="text-primary-600 hover:underline">Syarat & Ketentuan</a>
          dan
          <a href="/privacy-policy" class="text-primary-600 hover:underline">Kebijakan Privasi</a>
        </label>
      </div>
      <p v-if="errors.accept_terms" class="text-sm text-danger-600 -mt-2">{{ errors.accept_terms }}</p>

      <!-- Error message -->
      <div v-if="serverError" class="alert alert-danger">
        {{ serverError }}
      </div>

      <!-- Submit -->
      <UiButton
        type="submit"
        block
        :loading="loading"
        icon="heroicons:user-plus"
      >
        Daftar Sekarang
      </UiButton>
    </form>

    <!-- Divider -->
    <div class="relative my-6">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-gray-200" />
      </div>
      <div class="relative flex justify-center text-sm">
        <span class="px-4 bg-white text-gray-500">atau</span>
      </div>
    </div>

    <!-- Login link -->
    <p class="text-center text-gray-600 text-sm">
      Sudah punya akun?
      <NuxtLink to="/login" class="text-primary-600 hover:text-primary-700 font-medium">
        Masuk di sini
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const toast = useToast()

const form = ref({
  name: '',
  nip: '',
  email: '',
  unit_kerja: '',
  password: '',
  password_confirmation: '',
  accept_terms: false,
})

const errors = ref({
  name: '',
  nip: '',
  email: '',
  unit_kerja: '',
  password: '',
  password_confirmation: '',
  accept_terms: '',
})

const serverError = ref('')
const loading = ref(false)
const showPassword = ref(false)
const showConfirm = ref(false)

const unitKerjaOptions = [
  { label: 'Kantor Kemenag Tanah Datar', value: 'kantor' },
  { label: 'MTsN 1 Tanah Datar', value: 'mtsn1' },
  { label: 'MTsN 2 Tanah Datar', value: 'mtsn2' },
  { label: 'MAN 1 Tanah Datar', value: 'man1' },
  { label: 'MAN 2 Tanah Datar', value: 'man2' },
  { label: 'MAN 3 Tanah Datar', value: 'man3' },
  { label: 'MIN Se-Tanah Datar', value: 'min' },
  { label: 'MTs Se-Tanah Datar', value: 'mts' },
  { label: 'MAN Se-Tanah Datar', value: 'man' },
]

const validate = () => {
  errors.value = {
    name: '',
    nip: '',
    email: '',
    unit_kerja: '',
    password: '',
    password_confirmation: '',
    accept_terms: '',
  }

  let isValid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'Nama wajib diisi'
    isValid = false
  }

  if (!form.value.nip.trim()) {
    errors.value.nip = 'NIP wajib diisi'
    isValid = false
  } else if (form.value.nip.length < 8) {
    errors.value.nip = 'NIP minimal 8 digit'
    isValid = false
  }

  if (!form.value.email.trim()) {
    errors.value.email = 'Email wajib diisi'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Format email tidak valid'
    isValid = false
  }

  if (!form.value.unit_kerja) {
    errors.value.unit_kerja = 'Unit kerja wajib dipilih'
    isValid = false
  }

  if (!form.value.password) {
    errors.value.password = 'Password wajib diisi'
    isValid = false
  } else if (form.value.password.length < 8) {
    errors.value.password = 'Password minimal 8 karakter'
    isValid = false
  }

  if (form.value.password !== form.value.password_confirmation) {
    errors.value.password_confirmation = 'Password tidak cocok'
    isValid = false
  }

  if (!form.value.accept_terms) {
    errors.value.accept_terms = 'Anda harus menyetujui syarat dan ketentuan'
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  serverError.value = ''

  if (!validate()) return

  loading.value = true

  try {
    const api = useApi()
    const response = await api.post('/register', {
      name: form.value.name,
      nip: form.value.nip,
      email: form.value.email,
      unit_kerja: form.value.unit_kerja,
      password: form.value.password,
      password_confirmation: form.value.password_confirmation,
    })

    if (response.success) {
      toast.success('Pendaftaran berhasil', 'Silakan login dengan akun Anda')
      navigateTo('/login')
    } else {
      serverError.value = response.message || 'Pendaftaran gagal. Silakan coba lagi.'

      if (response.errors) {
        Object.entries(response.errors).forEach(([field, messages]) => {
          if (field in errors.value) {
            errors.value[field as keyof typeof errors.value] = (messages as string[])[0]
          }
        })
      }
    }
  } catch (error) {
    serverError.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>
