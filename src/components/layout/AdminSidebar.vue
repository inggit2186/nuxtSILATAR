<template>
  <div>
    <!-- Mobile overlay -->
    <Transition name="fade">
      <div
        v-if="open"
        class="fixed inset-0 bg-black/50 z-40 md:hidden"
        @click="emit('close')"
      />
    </Transition>

    <!-- Sidebar -->
    <aside
      class="fixed top-0 left-0 h-full z-50 bg-white border-r border-gray-200 transition-all duration-300"
      :class="[
        open ? 'translate-x-0' : '-translate-x-full',
        'w-64 md:w-64'
      ]"
    >
      <!-- Logo -->
      <div class="h-16 flex items-center gap-3 px-6 border-b border-gray-100">
        <img
          src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
          alt="SI-LATAR"
          class="h-8 w-auto"
        />
        <div>
          <span class="font-bold text-primary-800">SI-LATAR</span>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="p-4 space-y-1 overflow-y-auto h-[calc(100vh-4rem)]">
        <!-- Main Menu -->
        <div class="mb-6">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
            Menu Utama
          </p>

          <NuxtLink
            v-for="item in mainMenu"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50'
            "
            @click="emit('close')"
          >
            <Icon :name="item.icon" class="w-5 h-5" />
            <span class="font-medium text-sm">{{ item.label }}</span>
            <span
              v-if="item.badge"
              class="ml-auto bg-primary-500 text-white text-xs px-2 py-0.5 rounded-full"
            >
              {{ item.badge }}
            </span>
          </NuxtLink>
        </div>

        <!-- Admin Menu -->
        <div v-if="isAdmin" class="mb-6">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
            Administrasi
          </p>

          <NuxtLink
            v-for="item in adminMenu"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50'
            "
            @click="emit('close')"
          >
            <Icon :name="item.icon" class="w-5 h-5" />
            <span class="font-medium text-sm">{{ item.label }}</span>
          </NuxtLink>
        </div>

        <!-- Services Menu -->
        <div class="mb-6">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
            Layanan
          </p>

          <NuxtLink
            v-for="item in servicesMenu"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50'
            "
            @click="emit('close')"
          >
            <Icon :name="item.icon" class="w-5 h-5" />
            <span class="font-medium text-sm">{{ item.label }}</span>
          </NuxtLink>
        </div>

        <!-- Bottom Section -->
        <div class="pt-4 border-t border-gray-100">
          <button
            @click="handleLogout"
            class="flex items-center gap-3 px-3 py-2.5 w-full text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
          >
            <Icon name="heroicons:arrow-right-start-on-rectangle" class="w-5 h-5" />
            <span class="font-medium text-sm">Keluar</span>
          </button>
        </div>
      </nav>
    </aside>
  </div>
</template>

<script setup lang="ts">
interface Props {
  open: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['close'])

const route = useRoute()
const { user, isAdmin, logout } = useAuth()

const mainMenu = [
  { label: 'Dashboard', icon: 'heroicons:home', to: '/dashboard' },
  { label: 'Kinerja Harian', icon: 'heroicons:document-chart-bar', to: '/kinerja-harian' },
  { label: 'Profil Saya', icon: 'heroicons:user', to: '/profile' },
]

const adminMenu = [
  { label: 'Admin Panel', icon: 'heroicons:cog-6-tooth', to: '/admin' },
  { label: 'Manajemen User', icon: 'heroicons:users', to: '/admin/users' },
  { label: 'Laporan Presensi', icon: 'heroicons:clipboard-document-check', to: '/admin/presensi' },
  { label: 'Madrasah', icon: 'heroicons:building-school', to: '/admin/madrasah' },
]

const servicesMenu = [
  { label: 'Unit Kerja', icon: 'heroicons:building-office', to: '/unit-kerja' },
  { label: 'Persuratan', icon: 'heroicons:document-text', to: '/persuratan' },
  { label: 'Keuangan', icon: 'heroicons:banknotes', to: '/keuangan' },
  { label: 'Pengaduan', icon: 'heroicons:exclamation-circle', to: '/pengaduan' },
]

const isActive = (path: string) => {
  if (path === '/dashboard') {
    return route.path === '/dashboard'
  }
  return route.path.startsWith(path)
}

const handleLogout = async () => {
  emit('close')
  await logout()
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>