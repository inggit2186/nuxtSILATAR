<template>
  <div class="min-h-screen">
    <!-- Header -->
    <SiteHeader />

    <!-- Main Content -->
    <main class="pt-16 lg:pt-20">
      <slot />
    </main>

    <!-- Footer -->
    <SiteFooter />

    <!-- Mobile Bottom Navigation -->
    <MobileNav class="fixed bottom-0 left-0 right-0 z-40 lg:hidden" />

    <!-- Toast Container -->
    <ToastContainer />
  </div>
</template>

<script setup lang="ts">
// Default layout - for public pages
</script>