<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Rekap Presensi</h1>
        <p class="text-gray-500 text-sm mt-1">Lihat laporan kehadiran pegawai</p>
      </div>
      <div class="flex gap-2">
        <UiButton variant="outline" @click="exportData">
          <Icon name="heroicons:arrow-down-tray" class="w-4 h-4 mr-2" />
          Export
        </UiButton>
      </div>
    </div>

    <!-- Filters -->
    <UiCard>
      <div class="flex flex-wrap gap-4 items-center">
        <UiInput v-model="filters.search" placeholder="Cari nama..." prefix-icon="heroicons:magnifying-glass" class="flex-1 min-w-[200px]" />
        <UiSelect v-model="filters.month" :options="monthOptions" placeholder="Bulan" class="w-40" />
        <UiSelect v-model="filters.institution" :options="institutionOptions" placeholder="Unit Kerja" class="w-48" />
        <UiSelect v-model="filters.status" :options="statusOptions" placeholder="Status" class="w-40" />
      </div>
    </UiCard>

    <!-- Stats -->
    <div class="grid sm:grid-cols-4 gap-4">
      <UiCard class="text-center"><div class="text-2xl font-bold text-success-600">{{ stats.present }}</div><div class="text-sm text-gray-500">Hadir</div></UiCard>
      <UiCard class="text-center"><div class="text-2xl font-bold text-warning-600">{{ stats.late }}</div><div class="text-sm text-gray-500">Terlambat</div></UiCard>
      <UiCard class="text-center"><div class="text-2xl font-bold text-danger-600">{{ stats.absent }}</div><div class="text-sm text-gray-500">Tidak Hadir</div></UiCard>
      <UiCard class="text-center"><div class="text-2xl font-bold text-primary-600">{{ stats.percentage }}%</div><div class="text-sm text-gray-500">Rata-rata</div></UiCard>
    </div>

    <!-- Table -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Nama</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Unit Kerja</th>
              <th class="text-center py-3 px-4 font-semibold text-gray-600 text-sm">Hadir</th>
              <th class="text-center py-3 px-4 font-semibold text-gray-600 text-sm">Terlambat</th>
              <th class="text-center py-3 px-4 font-semibold text-gray-600 text-sm">Izin</th>
              <th class="text-center py-3 px-4 font-semibold text-gray-600 text-sm">Alpha</th>
              <th class="text-center py-3 px-4 font-semibold text-gray-600 text-sm">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in filteredRecords" :key="record.id" class="border-b border-gray-100 hover:bg-gray-50">
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center"><span class="text-primary-600 text-xs font-semibold">{{ record.initials }}</span></div>
                  <span class="font-medium">{{ record.name }}</span>
                </div>
              </td>
              <td class="py-3 px-4 text-sm">{{ record.institution }}</td>
              <td class="py-3 px-4 text-center"><span class="font-medium text-success-600">{{ record.present }}</span></td>
              <td class="py-3 px-4 text-center"><span class="font-medium text-warning-600">{{ record.late }}</span></td>
              <td class="py-3 px-4 text-center"><span class="font-medium text-info-600">{{ record.permission }}</span></td>
              <td class="py-3 px-4 text-center"><span class="font-medium text-danger-600">{{ record.absent }}</span></td>
              <td class="py-3 px-4 text-center"><span class="font-medium">{{ record.total }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </UiCard>

    <!-- Daily Attendance Detail -->
    <UiCard title="Detail Presensi Harian">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 text-xs text-gray-500">
              <th class="text-left py-2 px-4">Tanggal</th>
              <th class="text-left py-2 px-4">Nama</th>
              <th class="text-left py-2 px-4">Jam Masuk</th>
              <th class="text-left py-2 px-4">Jam Pulang</th>
              <th class="text-left py-2 px-4">Status</th>
              <th class="text-left py-2 px-4">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="detail in dailyDetails" :key="detail.id" class="border-b border-gray-50 text-sm">
              <td class="py-2 px-4 text-gray-500">{{ detail.date }}</td>
              <td class="py-2 px-4">{{ detail.name }}</td>
              <td class="py-2 px-4">{{ detail.check_in }}</td>
              <td class="py-2 px-4">{{ detail.check_out }}</td>
              <td class="py-2 px-4">
                <span class="px-2 py-0.5 rounded-full text-xs" :class="detail.statusClass">{{ detail.status }}</span>
              </td>
              <td class="py-2 px-4 text-gray-500">{{ detail.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })

const toast = useToast()
const filters = ref({ search: '', month: '2024-01', institution: '', status: '' })

const monthOptions = [
  { label: 'Januari 2024', value: '2024-01' },
  { label: 'Desember 2023', value: '2023-12' },
]

const institutionOptions = [
  { label: 'Semua Unit', value: '' },
  { label: 'Kantor Kemenag', value: 'Kantor' },
  { label: 'MTsN 1', value: 'MTsN 1' },
  { label: 'MTsN 2', value: 'MTsN 2' },
]

const statusOptions = [
  { label: 'Semua', value: '' },
  { label: 'Hadir', value: 'present' },
  { label: 'Terlambat', value: 'late' },
  { label: 'Izin', value: 'permission' },
  { label: 'Alpha', value: 'absent' },
]

const stats = ref({ present: 142, late: 8, absent: 5, percentage: 94 })

const records = ref([
  { id: 1, name: 'Drs. H. Muslim, M.Si', initials: 'MH', institution: 'Kantor', present: 22, late: 1, permission: 0, absent: 0, total: 23 },
  { id: 2, name: 'H. Abbas, S.Ag, M.M', initials: 'HA', institution: 'Kantor', present: 23, late: 0, permission: 0, absent: 0, total: 23 },
  { id: 3, name: 'Drs. H. Anwar', initials: 'DA', institution: 'Kantor', present: 20, late: 2, permission: 1, absent: 0, total: 23 },
  { id: 4, name: 'Ahmad Dahlan', initials: 'AD', institution: 'MTsN 1', present: 21, late: 1, permission: 1, absent: 0, total: 23 },
])

const filteredRecords = computed(() => {
  let result = records.value
  if (filters.value.search) { const s = filters.value.search.toLowerCase(); result = result.filter(r => r.name.toLowerCase().includes(s)) }
  if (filters.value.institution) result = result.filter(r => r.institution === filters.value.institution)
  return result
})

const dailyDetails = ref([
  { id: 1, date: '15 Jan 2024', name: 'Ahmad Dahlan', check_in: '07:45', check_out: '16:30', status: 'Hadir', statusClass: 'bg-success-100 text-success-700', note: '-' },
  { id: 2, date: '15 Jan 2024', name: 'Budi Santoso', check_in: '08:15', check_out: '16:00', status: 'Terlambat', statusClass: 'bg-warning-100 text-warning-700', note: 'Terlambat karena macet' },
  { id: 3, date: '15 Jan 2024', name: 'Siti Aminah', check_in: '-', check_out: '-', status: 'Izin', statusClass: 'bg-info-100 text-info-700', note: 'Cuti tahunan' },
])

const exportData = () => { toast.success('Mengeksport data presensi...') }
</script>