<template>
  <nav class="fixed bottom-0 left-0 right-0 z-40 glass border-t border-gray-200 safe-area-bottom">
    <div class="flex items-center justify-around h-16">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.to"
        :to="item.to"
        class="flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors"
        :class="
          isActive(item.to)
            ? 'text-primary-600'
            : 'text-gray-500 hover:text-gray-700'
        "
      >
        <div class="relative">
          <Icon :name="item.icon" class="w-5 h-5" />
          <span
            v-if="item.badge"
            class="absolute -top-1 -right-1 w-4 h-4 bg-danger-500 text-white text-[10px] rounded-full flex items-center justify-center"
          >
            {{ item.badge > 9 ? '9+' : item.badge }}
          </span>
        </div>
        <span class="text-[10px] font-medium">{{ item.label }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
const route = useRoute()
const { isAuthenticated, user, isKantor } = useAuth()

interface MenuItem {
  label: string
  icon: string
  to: string
  badge?: number
}

const menuItems = computed<MenuItem[]>(() => {
  const baseItems: MenuItem[] = [
    { label: 'Home', icon: 'heroicons:home', to: '/' },
    { label: 'Kinerja', icon: 'heroicons:briefcase', to: '/kinerja-harian' },
    { label: 'Layanan', icon: 'heroicons:rocket-launch', to: '/layanan' },
    { label: 'Satker', icon: 'heroicons:building-office', to: '/satuan-kerja' },
  ]

  if (isAuthenticated.value) {
    if (isKantor.value) {
      return [
        ...baseItems.slice(0, 4),
        { label: 'Profil', icon: 'heroicons:user-circle', to: '/profile' },
      ]
    }
    return baseItems
  }

  return [
    ...baseItems.slice(0, 4),
    { label: 'Login', icon: 'heroicons:arrow-right-on-rectangle', to: '/login' },
  ]
})

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path.startsWith(path)
}
</script>

<style scoped>
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>