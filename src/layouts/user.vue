<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <SiteHeader />

    <!-- Main Content Area -->
    <div class="pt-16 pb-20 md:pb-0">
      <slot />
    </div>

    <!-- Mobile Bottom Navigation -->
    <MobileNav class="fixed bottom-0 left-0 right-0 z-40 md:hidden" />

    <!-- PWA Install Prompt -->
    <PwaInstallPrompt />
  </div>
</template>

<script setup lang="ts">
// User layout - for authenticated users
</script>