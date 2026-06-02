<template>
  <div class="min-h-screen bg-gray-100">
    <div class="flex">
      <!-- Sidebar -->
      <AdminSidebar
        :open="sidebarOpen"
        @close="toggleSidebar"
      />

      <!-- Main Content -->
      <div
        class="flex-1 transition-all duration-300"
        :class="sidebarOpen ? 'md:ml-64' : 'md:ml-20'"
      >
        <!-- Header -->
        <header class="sticky top-0 z-30 bg-white shadow-sm">
          <div class="flex items-center justify-between px-4 py-3">
            <!-- Mobile menu button -->
            <button
              @click="toggleSidebar"
              class="btn-ghost p-2 rounded-lg md:hidden"
            >
              <Icon name="heroicons:bars-3" class="w-6 h-6" />
            </button>

            <!-- Page title -->
            <div class="flex items-center gap-4">
              <button
                @click="toggleSidebar"
                class="btn-ghost p-2 rounded-lg hidden md:flex"
              >
                <Icon
                  :name="sidebarOpen ? 'heroicons:bars-3' : 'heroicons:bars-3'"
                  class="w-5 h-5"
                />
              </button>
              <h1 class="text-lg font-semibold text-gray-800">
                {{ pageTitle }}
              </h1>
            </div>

            <!-- User menu -->
            <div class="flex items-center gap-3">
              <!-- Notifications -->
              <button class="btn-ghost p-2 rounded-lg relative">
                <Icon name="heroicons:bell" class="w-5 h-5" />
                <span
                  v-if="unreadNotifications > 0"
                  class="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full"
                />
              </button>

              <!-- User dropdown -->
              <div class="relative" ref="userMenuRef">
                <button
                  @click="showUserMenu = !showUserMenu"
                  class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-primary-600 font-medium text-sm">
                      {{ userInitials }}
                    </span>
                  </div>
                  <span class="hidden md:block text-sm font-medium text-gray-700">
                    {{ user?.name || 'User' }}
                  </span>
                  <Icon name="heroicons:chevron-down" class="w-4 h-4" />
                </button>

                <!-- Dropdown menu -->
                <Transition name="dropdown">
                  <div
                    v-if="showUserMenu"
                    class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg py-2 border border-gray-100"
                  >
                    <div class="px-4 py-2 border-b border-gray-100">
                      <p class="font-medium text-gray-900">{{ user?.name }}</p>
                      <p class="text-sm text-gray-500">{{ user?.email }}</p>
                    </div>

                    <NuxtLink
                      to="/profile"
                      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                      @click="showUserMenu = false"
                    >
                      <Icon name="heroicons:user" class="w-5 h-5 text-gray-400" />
                      <span>Profil Saya</span>
                    </NuxtLink>

                    <NuxtLink
                      to="/dashboard"
                      class="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
                      @click="showUserMenu = false"
                    >
                      <Icon name="heroicons:home" class="w-5 h-5 text-gray-400" />
                      <span>Dashboard</span>
                    </NuxtLink>

                    <div class="border-t border-gray-100 my-1" />

                    <button
                      @click="handleLogout"
                      class="flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-gray-50 transition-colors text-danger-600"
                    >
                      <Icon name="heroicons:arrow-right-start-on-rectangle" class="w-5 h-5" />
                      <span>Keluar</span>
                    </button>
                  </div>
                </Transition>
              </div>
            </div>
          </div>
        </header>

        <!-- Page Content -->
        <main class="p-4 md:p-6">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'

const route = useRoute()
const router = useRouter()
const { user, logout } = useAuth()

const appStore = useAppStore()
const sidebarOpen = ref(true)
const showUserMenu = ref(false)
const userMenuRef = ref<HTMLElement | null>(null)
const unreadNotifications = ref(0)

const pageTitle = computed(() => {
  return route.meta.title as string || route.name?.toString().replace(/-/g, ' ').replace(/\//g, ' / ') || 'Dashboard'
})

const userInitials = computed(() => {
  if (!user.value?.name) return 'U'
  return user.value.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()
})

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
  appStore.setSidebar(sidebarOpen.value)
}

const handleLogout = async () => {
  showUserMenu.value = false
  await logout()
}

onClickOutside(userMenuRef, () => {
  showUserMenu.value = false
})
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>