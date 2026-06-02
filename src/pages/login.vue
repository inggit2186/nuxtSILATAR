<template>
  <div class="animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-8">
      <h2 class="text-2xl font-heading font-bold text-slate-900">Selamat Datang</h2>
      <p class="text-gray-500 mt-1">Silakan masukkan Email/NIP dan Password Anda</p>
    </div>

    <form @submit.prevent="handleLogin" class="space-y-5">
      <!-- NIP/Email -->
      <div>
        <label class="form-label">Email / NIP</label>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon name="heroicons:mail" class="w-5 h-5" />
          </span>
          <input
            v-model="form.nip"
            type="text"
            class="form-control pl-12"
            placeholder="Email / NIP"
            :class="errors.nip ? 'input-error' : ''"
          />
        </div>
        <p v-if="errors.nip" class="text-sm text-danger-500 mt-1">{{ errors.nip }}</p>
      </div>

      <!-- Password -->
      <div>
        <label class="form-label">Password</label>
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Icon name="heroicons:lock-closed" class="w-5 h-5" />
          </span>
          <input
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            class="form-control pl-12 pr-12"
            placeholder="Password"
            :class="errors.password ? 'input-error' : ''"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <Icon :name="showPassword ? 'heroicons:eye-slash' : 'heroicons:eye'" class="w-5 h-5" />
          </button>
        </div>
        <p v-if="errors.password" class="text-sm text-danger-500 mt-1">{{ errors.password }}</p>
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
        <NuxtLink to="/forgot-password" class="text-sm text-primary-600 hover:text-primary-700 font-medium">
          Lupa Password?
        </NuxtLink>
      </div>

      <!-- Error message -->
      <div v-if="serverError" class="alert alert-danger">
        <Icon name="heroicons:exclamation-circle" class="w-5 h-5 inline mr-2" />
        {{ serverError }}
      </div>

      <!-- Submit -->
      <button
        type="submit"
        class="btn btn-primary w-full py-3 text-base"
        :disabled="loading"
      >
        <span v-if="loading" class="flex items-center justify-center gap-2">
          <svg class="animate-spin w-5 h-5" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Assalamualaikum...
        </span>
        <span v-else class="flex items-center justify-center gap-2">
          <Icon name="heroicons:arrow-right-start-on-rectangle" class="w-5 h-5" />
          Masuk
        </span>
      </button>
    </form>

    <!-- Register link -->
    <div class="mt-6 text-center">
      <p class="text-gray-600">
        Belum punya akun?
        <NuxtLink to="/register" class="text-primary-600 hover:text-primary-700 font-semibold">
          REGISTRASI
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const router = useRouter()
const route = useRoute()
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
    const api = useApi()
    const response = await api.post('/login', {
      source: 'NuxtJS',
      email: form.value.nip,
      password: form.value.password,
      device_id: 'silatarV2nuxt2024',
    })

    if (response.success) {
      const authStore = useAuthStore()
      authStore.setUser(response.data)
      authStore.setToken(response.data.token)

      if (form.value.remember) {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('remember', 'true')
        }
      }

      toast.success('Berhasil Masuk', `Selamat datang, ${response.data.name}!`)

      const redirect = route.query.redirect as string
      router.push(redirect || '/dashboard')
    } else {
      serverError.value = response.message || 'Login gagal. Silakan coba lagi.'
    }
  } catch (error: any) {
    serverError.value = error?.response?.data?.message || 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>