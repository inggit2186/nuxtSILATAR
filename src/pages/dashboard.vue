<template>
  <div class="space-y-6">
    <UiCard title="Dashboard" subtitle="Selamat datang di SI-LATAR">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Stats Cards -->
        <div class="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-primary-100 text-sm">Total Layanan</p>
              <p class="text-3xl font-bold mt-1">{{ stats.totalLayanan }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:document-text" class="w-6 h-6" />
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-success-500 to-success-600 rounded-xl p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-success-100 text-sm">Selesai</p>
              <p class="text-3xl font-bold mt-1">{{ stats.selesai }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:check-circle" class="w-6 h-6" />
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-yellow-100 text-sm">Proses</p>
              <p class="text-3xl font-bold mt-1">{{ stats.proses }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:clock" class="w-6 h-6" />
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-danger-500 to-danger-600 rounded-xl p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-danger-100 text-sm">Ditolak</p>
              <p class="text-3xl font-bold mt-1">{{ stats.ditolak }}</p>
            </div>
            <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:x-circle" class="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </UiCard>

    <!-- Quick Actions -->
    <UiCard title="Aksi Cepat" subtitle="Layanan yang sering digunakan">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <NuxtLink
          v-for="action in quickActions"
          :key="action.to"
          :to="action.to"
          class="p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all text-center group"
        >
          <div class="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-100 transition-colors">
            <Icon :name="action.icon" class="w-6 h-6 text-gray-600 group-hover:text-primary-600" />
          </div>
          <span class="text-sm font-medium text-gray-700 group-hover:text-primary-700">
            {{ action.label }}
          </span>
        </NuxtLink>
      </div>
    </UiCard>

    <!-- Recent Activity -->
    <UiCard title="Aktivitas Terbaru" subtitle="Riwayat layanan Anda">
      <div v-if="loading" class="flex justify-center py-8">
        <div class="spinner-md" />
      </div>

      <div v-else-if="activities.length === 0" class="text-center py-8">
        <Icon name="heroicons:inbox" class="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p class="text-gray-500">Belum ada aktivitas</p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="activity in activities"
          :key="activity.id"
          class="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
        >
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            :class="statusColor(activity.status)"
          >
            <Icon :name="statusIcon(activity.status)" class="w-5 h-5" />
          </div>
          <div class="flex-1">
            <p class="font-medium text-gray-900">{{ activity.title }}</p>
            <p class="text-sm text-gray-500">{{ activity.description }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-500">{{ formatDate(activity.date) }}</p>
          </div>
        </div>
      </div>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
})

const { user } = useAuth()
const loading = ref(false)

const stats = ref({
  totalLayanan: 0,
  selesai: 0,
  proses: 0,
  ditolak: 0,
})

const activities = ref([])

const quickActions = [
  { label: 'Kinerja Harian', icon: 'heroicons:document-chart-bar', to: '/kinerja-harian' },
  { label: 'Pengajuan Cuti', icon: 'heroicons:calendar', to: '/cuti' },
  { label: 'Slip Gaji', icon: 'heroicons:banknotes', to: '/slip-gaji' },
  { label: 'Konsultasi', icon: 'heroicons:chat-bubble-left-right', to: '/konsultasi' },
]

const statusColor = (status: string) => {
  const colors: Record<string, string> = {
    selesai: 'bg-success-100 text-success-600',
    proses: 'bg-yellow-100 text-yellow-600',
    ditolak: 'bg-danger-100 text-danger-600',
    baru: 'bg-primary-100 text-primary-600',
  }
  return colors[status] || colors.baru
}

const statusIcon = (status: string) => {
  const icons: Record<string, string> = {
    selesai: 'heroicons:check-circle',
    proses: 'heroicons:clock',
    ditolak: 'heroicons:x-circle',
    baru: 'heroicons:document',
  }
  return icons[status] || icons.baru
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Fetch data
onMounted(async () => {
  loading.value = true
  try {
    const api = useApi()
    // const response = await api.get('/dashboard')
    // stats.value = response.data?.stats || stats.value
    // activities.value = response.data?.activities || []
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error)
  } finally {
    loading.value = false
  }
})
</script>