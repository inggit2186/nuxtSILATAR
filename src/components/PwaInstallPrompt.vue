<template>
  <Teleport to="body">
    <Transition name="slide-up">
      <div
        v-if="showBanner"
        class="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50"
      >
        <div class="bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 md:p-6">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <img
                src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
                alt="SI-LATAR"
                class="w-8 h-8"
              />
            </div>

            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">Install SI-LATAR</h3>
              <p class="text-sm text-gray-500 mt-1">
                Install aplikasi untuk pengalaman yang lebih baik dan akses offline.
              </p>

              <div class="flex gap-3 mt-4">
                <button
                  @click="installApp"
                  :disabled="installing"
                  class="btn btn-primary btn-sm flex-1"
                >
                  <Icon v-if="installing" name="heroicons:arrow-path" class="w-4 h-4 animate-spin" />
                  <span v-else>Install</span>
                </button>
                <button
                  @click="dismissBanner"
                  class="btn btn-ghost btn-sm"
                >
                  Nanti
                </button>
              </div>
            </div>

            <button
              @click="dismissBanner"
              class="text-gray-400 hover:text-gray-600 p-1"
            >
              <Icon name="heroicons:x-mark" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const deferredPrompt = ref<any>(null)
const showBanner = ref(false)
const installing = ref(false)

const installApp = async () => {
  if (!deferredPrompt.value) return

  installing.value = true

  // Show install prompt
  deferredPrompt.value.prompt()

  // Wait for user response
  const { outcome } = await deferredPrompt.value.userChoice

  // Hide our install prompt
  showBanner.value = false
  deferredPrompt.value = null
  installing.value = false

  // Store dismissal in localStorage
  localStorage.setItem('pwa-install-dismissed', Date.now().toString())
}

const dismissBanner = () => {
  showBanner.value = false
  localStorage.setItem('pwa-install-dismissed', Date.now().toString())
}

// Listen for the beforeinstallprompt event
onMounted(() => {
  // Check if dismissed recently (24 hours)
  const dismissed = localStorage.getItem('pwa-install-dismissed')
  if (dismissed) {
    const dismissedTime = parseInt(dismissed)
    const oneDay = 24 * 60 * 60 * 1000
    if (Date.now() - dismissedTime < oneDay) {
      return // Don't show for 24 hours
    }
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferredPrompt.value = e

    // Show our custom install prompt after a delay
    setTimeout(() => {
      showBanner.value = true
    }, 3000) // Show after 3 seconds
  })
})
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>