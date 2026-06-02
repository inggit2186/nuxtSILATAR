<template>
  <div class="animate-fade-in">
    <h2 class="text-2xl font-bold text-center mb-2">Masuk ke Akun</h2>
    <p class="text-gray-500 text-center mb-6">Silakan masuk dengan akun Anda</p>

    <form @submit.prevent="handleLogin" class="space-y-4">
      <!-- NIP/Email -->
      <UiInput
        v-model="form.nip"
        label="NIP / Email"
        placeholder="Masukkan NIP atau email"
        prefix-icon="heroicons:user"
        :error="errors.nip"
        required
      />

      <!-- Password -->
      <div class="relative">
        <UiInput
          v-model="form.password"
          label="Password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="Masukkan password"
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

      <!-- Remember & Forgot -->
      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            v-model="form.remember"
            type="checkbox"
            class="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span class="text-sm text-gray-600">Ingat saya</span>
        </label>
        <NuxtLink to="/forgot-password" class="text-sm text-primary-600 hover:text-primary-700">
          Lupa password?
        </NuxtLink>
      </div>

      <!-- Error message -->
      <div v-if="serverError" class="alert alert-danger">
        {{ serverError }}
      </div>

      <!-- Submit -->
      <UiButton
        type="submit"
        block
        :loading="loading"
        icon="heroicons:arrow-right-start-on-rectangle"
      >
        Masuk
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

    <!-- Register link -->
    <p class="text-center text-gray-600 text-sm">
      Belum punya akun?
      <NuxtLink to="/register" class="text-primary-600 hover:text-primary-700 font-medium">
        Daftar di sini
      </NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const { login } = useAuth()
const toast = useToast()

const form = ref({
  nip: '',
  password: '',
  remember: false,
})

const errors = ref({
  nip: '',
  password: '',
})

const serverError = ref('')
const loading = ref(false)
const showPassword = ref(false)

const validate = () => {
  errors.value = { nip: '', password: '' }
  let isValid = true

  if (!form.value.nip.trim()) {
    errors.value.nip = 'NIP/Email wajib diisi'
    isValid = false
  }

  if (!form.value.password) {
    errors.value.password = 'Password wajib diisi'
    isValid = false
  }

  return isValid
}

const handleLogin = async () => {
  serverError.value = ''

  if (!validate()) return

  loading.value = true

  try {
    const result = await login({
      email: form.value.nip,
      password: form.value.password,
    })

    if (result.success) {
      toast.success('Berhasil masuk', `Selamat datang, ${result.data?.name}!`)
    } else {
      serverError.value = result.message || 'Login gagal. Silakan coba lagi.'
    }
  } catch (error) {
    serverError.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>