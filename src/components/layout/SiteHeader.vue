<template>
  <header class="header sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
    <div class="container mx-auto px-4">
      <nav class="flex items-center justify-between h-16 lg:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3">
          <img
            src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
            alt="SI-LATAR"
            class="h-10 w-auto"
          />
          <div class="hidden lg:block">
            <span class="font-heading font-bold text-lg text-primary-600">SI-LATAR</span>
            <p class="text-xs text-gray-500 -mt-0.5">Kemenag Tanah Datar</p>
          </div>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden lg:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
            :class="isActive(item.to)
              ? 'bg-primary-50 text-primary-700'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Right Section -->
        <div class="flex items-center gap-3">
          <template v-if="!isAuthenticated">
            <NuxtLink to="/login" class="btn btn-ghost hidden sm:flex">
              Sign In
            </NuxtLink>
            <NuxtLink to="/register" class="btn btn-primary">
              Sign Up
            </NuxtLink>
          </template>

          <template v-else>
            <div class="hidden sm:flex items-center gap-3">
              <NuxtLink to="/dashboard" class="btn btn-ghost">
                Dashboard
              </NuxtLink>
              <div class="relative group">
                <button class="flex items-center gap-2">
                  <div class="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-warm rounded-full flex items-center justify-center">
                    <span class="text-white font-semibold text-sm">{{ userInitials }}</span>
                  </div>
                </button>
                <div class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div class="p-3 border-b border-gray-100">
                    <p class="font-medium text-gray-900 text-sm">{{ user?.name }}</p>
                    <p class="text-xs text-gray-500">{{ user?.email }}</p>
                  </div>
                  <div class="p-2">
                    <NuxtLink to="/profile" class="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                      <Icon name="heroicons:user" class="w-4 h-4" />
                      Profile
                    </NuxtLink>
                    <button @click="handleLogout" class="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                      <Icon name="heroicons:arrow-right-on-rectangle" class="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </template>

          <!-- Mobile menu button -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Icon
              :name="mobileMenuOpen ? 'heroicons:x-mark' : 'heroicons:bars-3'"
              class="w-6 h-6"
            />
          </button>
        </div>
      </nav>

      <!-- Mobile Navigation -->
      <Transition name="slide-down">
        <div v-if="mobileMenuOpen" class="lg:hidden py-4 border-t border-gray-100">
          <nav class="flex flex-col gap-1">
            <NuxtLink
              v-for="item in navItems"
              :key="item.to"
              :to="item.to"
              class="px-4 py-3 rounded-xl text-sm font-medium transition-colors"
              :class="isActive(item.to)
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50'"
              @click="mobileMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>

            <div class="border-t border-gray-100 px-2 pt-2">
              <template v-if="!isAuthenticated">
                <NuxtLink
                  to="/login"
                  class="block px-4 py-3 text-center btn-outline mb-2"
                  @click="mobileMenuOpen = false"
                >
                  Sign In
                </NuxtLink>
                <NuxtLink
                  to="/register"
                  class="block px-4 py-3 text-center btn btn-primary"
                  @click="mobileMenuOpen = false"
                >
                  Sign Up
                </NuxtLink>
              </template>
              <template v-else>
                <NuxtLink
                  to="/dashboard"
                  class="block px-4 py-3 text-center btn btn-primary mb-2"
                  @click="mobileMenuOpen = false"
                >
                  Dashboard
                </NuxtLink>
                <button
                  @click="handleLogout"
                  class="block w-full px-4 py-3 text-center text-gray-600 hover:bg-gray-50 rounded-xl"
                >
                  Sign Out
                </button>
              </template>
            </div>
          </nav>
        </div>
      </Transition>
    </div>

    <!-- Mobile Navigation Overlay -->
    <Transition name="fade">
      <div
        v-if="mobileMenuOpen"
        class="fixed inset-0 bg-black/30 z-[-1] lg:hidden"
        @click="mobileMenuOpen = false"
      ></div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const mobileMenuOpen = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)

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

const handleLogout = async () => {
  authStore.logout()
  router.push('/login')
  mobileMenuOpen.value = false
}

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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>