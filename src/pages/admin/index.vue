<template>
  <div class="space-y-6">
    <!-- Welcome -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Dashboard Admin</h1>
        <p class="text-gray-500 text-sm mt-1">Selamat datang, {{ user?.name }}</p>
      </div>
      <div class="text-sm text-gray-400">
        {{ currentDate }}
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard class="bg-gradient-to-br from-primary-500 to-primary-600 text-white border-0">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-primary-100 text-sm">Total User</p>
            <p class="text-3xl font-bold mt-1">{{ stats.users }}</p>
          </div>
          <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Icon name="heroicons:users" class="w-6 h-6" />
          </div>
        </div>
      </UiCard>

      <UiCard class="bg-gradient-to-br from-success-500 to-success-600 text-white border-0">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-success-100 text-sm">Kehadiran Hari Ini</p>
            <p class="text-3xl font-bold mt-1">{{ stats.attendance }}%</p>
          </div>
          <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Icon name="heroicons:check-circle" class="w-6 h-6" />
          </div>
        </div>
      </UiCard>

      <UiCard class="bg-gradient-to-br from-warning-500 to-warning-600 text-white border-0">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-warning-100 text-sm">Pending Cuti</p>
            <p class="text-3xl font-bold mt-1">{{ stats.pendingLeave }}</p>
          </div>
          <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Icon name="heroicons:calendar" class="w-6 h-6" />
          </div>
        </div>
      </UiCard>

      <UiCard class="bg-gradient-to-br from-info-500 to-info-600 text-white border-0">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-info-100 text-sm">Total Madrasah</p>
            <p class="text-3xl font-bold mt-1">{{ stats.madrasah }}</p>
          </div>
          <div class="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <Icon name="heroicons:building-school" class="w-6 h-6" />
          </div>
        </div>
      </UiCard>
    </div>

    <!-- Charts Row -->
    <div class="grid lg:grid-cols-2 gap-6">
      <!-- Attendance Chart -->
      <UiCard title="Statistik Kehadiran">
        <div class="h-64 flex items-end justify-between gap-2">
          <div
            v-for="(day, index) in attendanceData"
            :key="index"
            class="flex-1 flex flex-col items-center gap-2"
          >
            <div
              class="w-full bg-primary-200 rounded-t transition-all hover:bg-primary-400"
              :style="{ height: day.percentage + '%' }"
              :title="day.percentage + '%'"
            ></div>
            <span class="text-xs text-gray-500">{{ day.label }}</span>
          </div>
        </div>
      </UiCard>

      <!-- Recent Activity -->
      <UiCard title="Aktivitas Terbaru">
        <div class="space-y-4">
          <div
            v-for="activity in recentActivities"
            :key="activity.id"
            class="flex items-start gap-3"
          >
            <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" :class="activity.iconBg">
              <Icon :name="activity.icon" class="w-4 h-4" :class="activity.iconColor" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-gray-900">{{ activity.text }}</p>
              <p class="text-xs text-gray-400 mt-1">{{ activity.time }}</p>
            </div>
          </div>
        </div>
      </UiCard>
    </div>

    <!-- Quick Actions -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <NuxtLink to="/admin/users">
        <UiCard hover class="cursor-pointer h-full">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:user-group" class="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <h3 class="font-medium text-gray-900">Kelola User</h3>
              <p class="text-sm text-gray-500">Tambah, edit, hapus user</p>
            </div>
          </div>
        </UiCard>
      </NuxtLink>

      <NuxtLink to="/admin/presensi">
        <UiCard hover class="cursor-pointer h-full">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:clock" class="w-6 h-6 text-success-600" />
            </div>
            <div>
              <h3 class="font-medium text-gray-900">Rekap Presensi</h3>
              <p class="text-sm text-gray-500">Lihat laporan kehadiran</p>
            </div>
          </div>
        </UiCard>
      </NuxtLink>

      <NuxtLink to="/admin/madrasah">
        <UiCard hover class="cursor-pointer h-full">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:building-school" class="w-6 h-6 text-warning-600" />
            </div>
            <div>
              <h3 class="font-medium text-gray-900">Kelola Madrasah</h3>
              <p class="text-sm text-gray-500">Atur data madrasah</p>
            </div>
          </div>
        </UiCard>
      </NuxtLink>

      <NuxtLink to="/profile">
        <UiCard hover class="cursor-pointer h-full">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-info-100 rounded-lg flex items-center justify-center">
              <Icon name="heroicons:cog-6-tooth" class="w-6 h-6 text-info-600" />
            </div>
            <div>
              <h3 class="font-medium text-gray-900">Pengaturan</h3>
              <p class="text-sm text-gray-500">Konfigurasi sistem</p>
            </div>
          </div>
        </UiCard>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'admin',
})

const { user } = useAuth()

const currentDate = computed(() => {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
})

const stats = ref({
  users: 156,
  attendance: 92,
  pendingLeave: 5,
  madrasah: 12,
})

const attendanceData = ref([
  { label: 'Sen', percentage: 85 },
  { label: 'Sel', percentage: 92 },
  { label: 'Rab', percentage: 88 },
  { label: 'Kam', percentage: 95 },
  { label: 'Jum', percentage: 90 },
])

const recentActivities = ref([
  { id: 1, text: 'Ahmad Dahlan mengajukan cuti', icon: 'heroicons:calendar', iconBg: 'bg-warning-100', iconColor: 'text-warning-600', time: '5 menit lalu' },
  { id: 2, text: '3 user baru terdaftar hari ini', icon: 'heroicons:user-plus', iconBg: 'bg-success-100', iconColor: 'text-success-600', time: '30 menit lalu' },
  { id: 3, text: 'Verifikasi kinerja bulanan selesai', icon: 'heroicons:check', iconBg: 'bg-primary-100', iconColor: 'text-primary-600', time: '1 jam lalu' },
  { id: 4, text: 'MTsN 1 Tanah Datar update data', icon: 'heroicons:building-office', iconBg: 'bg-info-100', iconColor: 'text-info-600', time: '2 jam lalu' },
])
</script>