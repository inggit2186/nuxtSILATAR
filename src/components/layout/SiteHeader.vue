<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3">
          <img
            src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
            alt="SI-LATAR"
            class="h-10 w-auto"
          />
          <div class="hidden sm:block">
            <span class="font-bold text-lg text-primary-800">SI-LATAR</span>
            <p class="text-xs text-gray-500 -mt-1">Kemenag Tanah Datar</p>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            "
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Right Section -->
        <div class="flex items-center gap-3">
          <!-- Auth buttons -->
          <template v-if="!isAuthenticated">
            <NuxtLink to="/login" class="btn-ghost hidden sm:flex">
              Masuk
            </NuxtLink>
            <NuxtLink to="/login" class="btn-primary">
              Login
            </NuxtLink>
          </template>

          <template v-else>
            <NuxtLink to="/dashboard" class="btn-ghost hidden sm:flex">
              Dashboard
            </NuxtLink>
            <div class="hidden sm:flex items-center gap-2">
              <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                <span class="text-primary-600 font-medium text-xs">
                  {{ userInitials }}
                </span>
              </div>
            </div>
          </template>

          <!-- Mobile menu button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden btn-ghost p-2 rounded-lg"
          >
            <Icon
              :name="mobileMenuOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'"
              class="w-6 h-6"
            />
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <Transition name="slide-down">
        <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-gray-100">
          <nav class="flex flex-col gap-1">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="px-4 py-3 rounded-lg text-sm font-medium transition-colors"
              :class="
                isActive(item.to)
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-50'
              "
              @click="mobileMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>

            <div class="border-t border-gray-100 my-2 pt-2">
              <template v-if="!isAuthenticated">
                <NuxtLink
                  to="/login"
                  class="block px-4 py-3 text-center btn-outline"
                  @click="mobileMenuOpen = false"
                >
                  Masuk
                </NuxtLink>
              </template>
              <template v-else>
                <NuxtLink
                  to="/dashboard"
                  class="block px-4 py-3 text-center btn-primary"
                  @click="mobileMenuOpen = false"
                >
                  Dashboard
                </NuxtLink>
              </template>
            </div>
          </nav>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { isAuthenticated, user } = useAuth()

const mobileMenuOpen = ref(false)

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang', to: '/about' },
  { label: 'Layanan', to: '/layanan' },
  { label: 'Galeri', to: '/gallery' },
  { label: 'Kontak', to: '/contact' },
]

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}

const userInitials = computed(() => {
  if (!user.value?.name) return 'U'
  return user.value.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
})

// Close mobile menu on route change
watch(() => route.path, () => {
  mobileMenuOpen.value = false
})
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>