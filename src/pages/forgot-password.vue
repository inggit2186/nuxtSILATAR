<template>
  <div class="animate-fade-in">
    <div class="text-center mb-8">
      <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="heroicons:key" class="w-8 h-8 text-primary-600" />
      </div>
      <h2 class="text-2xl font-bold text-center mb-2">Lupa Password?</h2>
      <p class="text-gray-500 text-center">
        Masukkan email Anda untuk menerima link reset password
      </p>
    </div>

    <!-- Success State -->
    <div v-if="successSent" class="text-center">
      <div class="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="heroicons:envelope" class="w-8 h-8 text-success-600" />
      </div>
      <h3 class="text-lg font-semibold text-gray-900 mb-2">Email Terkirim!</h3>
      <p class="text-gray-500 text-sm mb-6">
        Kami telah mengirim link reset password ke email<br />
        <span class="font-medium text-gray-700">{{ form.email }}</span>
      </p>
      <p class="text-sm text-gray-500 mb-6">
        Tidak menerima email? Periksa folder spam atau
        <button @click="resetForm" class="text-primary-600 hover:underline">
          coba lagi
        </button>
      </p>
      <UiButton
        variant="outline"
        block
        @click="navigateTo('/login')"
      >
        Kembali ke Login
      </UiButton>
    </div>

    <!-- Form State -->
    <form v-else @submit.prevent="handleSubmit" class="space-y-4">
      <UiInput
        v-model="form.email"
        label="Email"
        type="email"
        placeholder="nama@email.com"
        prefix-icon="heroicons:envelope"
        :error="errors.email"
        required
      />

      <!-- Error message -->
      <div v-if="serverError" class="alert alert-danger">
        {{ serverError }}
      </div>

      <!-- Submit -->
      <UiButton
        type="submit"
        block
        :loading="loading"
        icon="heroicons:paper-airplane"
      >
        Kirim Link Reset
      </UiButton>
    </form>

    <!-- Back to login -->
    <div class="text-center mt-6">
      <NuxtLink to="/login" class="text-primary-600 hover:text-primary-700 text-sm font-medium">
        &larr; Kembali ke Login
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest',
})

const toast = useToast()

const form = ref({
  email: '',
})

const errors = ref({
  email: '',
})

const serverError = ref('')
const loading = ref(false)
const successSent = ref(false)

const validate = () => {
  errors.value = { email: '' }

  if (!form.value.email.trim()) {
    errors.value.email = 'Email wajib diisi'
    return false
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Format email tidak valid'
    return false
  }

  return true
}

const handleSubmit = async () => {
  serverError.value = ''

  if (!validate()) return

  loading.value = true

  try {
    const api = useApi()
    const response = await api.post('/forgot-password', {
      email: form.value.email,
    })

    if (response.success) {
      successSent.value = true
    } else {
      serverError.value = response.message || 'Gagal mengirim link reset. Silakan coba lagi.'

      if (response.errors?.email) {
        errors.value.email = response.errors.email[0]
      }
    }
  } catch (error) {
    serverError.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  successSent.value = false
  form.value.email = ''
  errors.value.email = ''
  serverError.value = ''
}
</script>