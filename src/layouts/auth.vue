<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-3">
          <img
            src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
            alt="SI-LATAR Logo"
            class="h-16 w-auto"
          />
        </NuxtLink>
        <h1 class="mt-4 text-2xl font-bold text-gray-900">SI-LATAR</h1>
        <p class="text-gray-500">Sistem Layanan Terpadu</p>
      </div>

      <!-- Auth Card -->
      <div class="card p-8">
        <slot />
      </div>

      <!-- Back to home -->
      <div class="text-center mt-6">
        <NuxtLink to="/" class="text-primary-600 hover:text-primary-700 text-sm font-medium">
          &larr; Kembali ke Beranda
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Auth layout - centered card design
</script>