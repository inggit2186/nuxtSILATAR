<template>
  <div class="min-h-screen theme-page-shell">
    <div class="flex items-center justify-center min-h-screen py-8 px-4">
      <div class="w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <NuxtLink to="/" class="inline-flex items-center gap-3">
            <img
              src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
              alt="SI-LATAR Logo"
              class="h-16 w-auto mx-auto"
            />
          </NuxtLink>
          <h1 class="mt-4 text-2xl font-heading font-bold text-slate-900">SI-LATAR</h1>
          <p class="text-gray-500">Sistem Layanan Terpadu</p>
        </div>

        <!-- Auth Card -->
        <div class="theme-surface p-8">
          <slot />
        </div>

        <!-- Back to home -->
        <div class="text-center mt-6">
          <NuxtLink to="/" class="text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors">
            &larr; Kembali ke Beranda
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Toast Container -->
    <ToastContainer />
  </div>
</template>

<script setup lang="ts">
// Auth layout - centered card design
</script>