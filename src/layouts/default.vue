<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <SiteHeader />

    <!-- Main Content -->
    <main class="pt-16">
      <slot />
    </main>

    <!-- Footer -->
    <SiteFooter />

    <!-- Mobile Bottom Navigation -->
    <MobileNav class="fixed bottom-0 left-0 right-0 z-40 md:hidden" />

    <!-- PWA Install Prompt -->
    <PwaInstallPrompt />
  </div>
</template>

<script setup lang="ts">
// Default layout - for public pages
</script>