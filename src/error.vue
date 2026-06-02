<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="text-center">
      <!-- Error Icon -->
      <div class="mb-6">
        <div v-if="error?.statusCode === 404" class="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
          <Icon name="heroicons:document" class="w-12 h-12 text-primary-600" />
        </div>
        <div v-else class="w-24 h-24 bg-danger-100 rounded-full flex items-center justify-center mx-auto">
          <Icon name="heroicons:exclamation-triangle" class="w-12 h-12 text-danger-600" />
        </div>
      </div>

      <!-- Error Code -->
      <h1 class="text-6xl font-bold text-gray-900 mb-2">
        {{ error?.statusCode || '500' }}
      </h1>

      <!-- Error Message -->
      <h2 class="text-xl font-semibold text-gray-700 mb-4">
        {{ errorTitle }}
      </h2>
      <p class="text-gray-500 mb-8 max-w-md mx-auto">
        {{ errorMessage }}
      </p>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button @click="handleError" class="btn btn-primary">
          <Icon name="heroicons:home" class="w-5 h-5" />
          Kembali ke Beranda
        </button>
        <button @click="goBack" class="btn btn-outline">
          <Icon name="heroicons:arrow-left" class="w-5 h-5" />
          Halaman Sebelumnya
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

interface Props {
  error: NuxtError
}

const props = defineProps<Props>()
const router = useRouter()

const errorTitle = computed(() => {
  switch (props.error?.statusCode) {
    case 404:
      return 'Halaman Tidak Ditemukan'
    case 403:
      return 'Akses Ditolak'
    case 500:
      return 'Server Error'
    case 401:
      return 'Unauthorized'
    default:
      return 'Terjadi Kesalahan'
  }
})

const errorMessage = computed(() => {
  switch (props.error?.statusCode) {
    case 404:
      return 'Halaman yang Anda cari tidak ditemukan. Mungkin telah dipindahkan atau dihapus.'
    case 403:
      return 'Anda tidak memiliki izin untuk mengakses halaman ini.'
    case 500:
      return 'Terjadi kesalahan di server. Silakan coba lagi nanti.'
    case 401:
      return 'Silakan masuk terlebih dahulu untuk mengakses halaman ini.'
    default:
      return props.error?.message || 'Terjadi kesalahan yang tidak terduga.'
  }
})

const handleError = () => {
  clearError({ redirect: '/' })
}

const goBack = () => {
  router.back()
}
</script>