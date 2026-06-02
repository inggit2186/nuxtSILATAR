<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Kinerja Harian</h1>
        <p class="text-gray-500 text-sm mt-1">Catat dan laporkan aktivitas harian Anda</p>
      </div>
      <UiButton @click="openForm" icon="heroicons:plus">
        Catat Kinerja
      </UiButton>
    </div>

    <!-- Stats Cards -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-primary-600">{{ stats.today }}</div>
        <div class="text-sm text-gray-500 mt-1">Hari Ini</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-success-600">{{ stats.thisWeek }}</div>
        <div class="text-sm text-gray-500 mt-1">Minggu Ini</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-warning-600">{{ stats.pending }}</div>
        <div class="text-sm text-gray-500 mt-1">Menunggu Validasi</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-gray-600">{{ stats.thisMonth }}</div>
        <div class="text-sm text-gray-500 mt-1">Bulan Ini</div>
      </UiCard>
    </div>

    <!-- Filter -->
    <UiCard>
      <div class="flex flex-wrap gap-4 items-center">
        <div class="flex-1 min-w-[200px]">
          <UiInput
            v-model="filters.search"
            placeholder="Cari aktivitas..."
            prefix-icon="heroicons:magnifying-glass"
          />
        </div>
        <UiSelect
          v-model="filters.status"
          :options="statusOptions"
          placeholder="Status"
          class="w-40"
        />
        <UiSelect
          v-model="filters.month"
          :options="monthOptions"
          placeholder="Bulan"
          class="w-40"
        />
        <button
          v-if="filters.search || filters.status || filters.month"
          @click="resetFilters"
          class="text-sm text-gray-500 hover:text-gray-700"
        >
          Reset Filter
        </button>
      </div>
    </UiCard>

    <!-- Records List -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Tanggal</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aktivitas</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Jam</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="record in filteredRecords"
              :key="record.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4 text-sm">{{ formatDate(record.date) }}</td>
              <td class="py-3 px-4">
                <div class="font-medium text-gray-900">{{ record.activity }}</div>
                <div class="text-sm text-gray-500">{{ record.description }}</div>
              </td>
              <td class="py-3 px-4 text-sm text-gray-600">
                {{ record.start_time }} - {{ record.end_time }}
              </td>
              <td class="py-3 px-4">
                <span
                  class="inline-flex px-2 py-1 rounded-full text-xs font-medium"
                  :class="statusClass(record.status)"
                >
                  {{ statusLabel(record.status) }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button
                    @click="viewRecord(record)"
                    class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                    title="Detail"
                  >
                    <Icon name="heroicons:eye" class="w-5 h-5" />
                  </button>
                  <button
                    v-if="record.status === 'draft'"
                    @click="editRecord(record)"
                    class="p-2 text-gray-400 hover:text-warning-600 transition-colors"
                    title="Edit"
                  >
                    <Icon name="heroicons:pencil" class="w-5 h-5" />
                  </button>
                  <button
                    v-if="record.status === 'draft'"
                    @click="deleteRecord(record.id)"
                    class="p-2 text-gray-400 hover:text-danger-600 transition-colors"
                    title="Hapus"
                  >
                    <Icon name="heroicons:trash" class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="filteredRecords.length === 0" class="text-center py-12">
          <Icon name="heroicons:clipboard-document-list" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Belum ada data kinerja</p>
          <UiButton variant="outline" class="mt-4" @click="openForm">
            Catat Kinerja Pertama
          </UiButton>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="flex justify-center mt-6">
        <div class="flex gap-1">
          <button
            v-for="page in totalPages"
            :key="page"
            @click="currentPage = page"
            class="px-3 py-1 rounded text-sm transition-colors"
            :class="currentPage === page
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ page }}
          </button>
        </div>
      </div>
    </UiCard>

    <!-- Form Modal -->
    <UiModal
      v-model="showModal"
      :title="isEditing ? 'Edit Kinerja' : 'Catat Kinerja Harian'"
      size="lg"
    >
      <form @submit.prevent="saveRecord" class="space-y-4">
        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.date"
            label="Tanggal"
            type="date"
            :error="errors.date"
            required
          />
          <UiSelect
            v-model="form.category"
            label="Kategori"
            :options="categoryOptions"
            placeholder="Pilih kategori"
            :error="errors.category"
            required
          />
        </div>

        <UiInput
          v-model="form.activity"
          label="Aktivitas"
          placeholder="Deskripsi aktivitas"
          :error="errors.activity"
          required
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea
            v-model="form.description"
            rows="3"
            placeholder="Detail aktivitas yang dilakukan..."
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            :class="errors.description ? 'border-danger-500' : ''"
          ></textarea>
          <p v-if="errors.description" class="text-sm text-danger-600 mt-1">{{ errors.description }}</p>
        </div>

        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.start_time"
            label="Jam Masuk"
            type="time"
            :error="errors.start_time"
            required
          />
          <UiInput
            v-model="form.end_time"
            label="Jam Pulang"
            type="time"
            :error="errors.end_time"
            required
          />
        </div>

        <UiSelect
          v-model="form.location"
          label="Lokasi"
          :options="locationOptions"
          placeholder="Pilih lokasi"
          :error="errors.location"
          required
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Output/Hasil</label>
          <textarea
            v-model="form.output"
            rows="2"
            placeholder="Hasil/output dari aktivitas..."
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          ></textarea>
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" @click="showModal = false">
            Batal
          </UiButton>
          <UiButton type="submit" :loading="saving">
            {{ isEditing ? 'Simpan Perubahan' : 'Simpan' }}
          </UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Modal -->
    <UiModal v-model="showViewModal" title="Detail Kinerja" size="md">
      <div v-if="selectedRecord" class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Tanggal</label>
            <p class="font-medium">{{ formatDate(selectedRecord.date) }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Kategori</label>
            <p class="font-medium">{{ selectedRecord.category }}</p>
          </div>
        </div>
        <div>
          <label class="text-xs text-gray-500">Aktivitas</label>
          <p class="font-medium">{{ selectedRecord.activity }}</p>
        </div>
        <div>
          <label class="text-xs text-gray-500">Deskripsi</label>
          <p class="text-gray-600">{{ selectedRecord.description || '-' }}</p>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Jam</label>
            <p class="font-medium">{{ selectedRecord.start_time }} - {{ selectedRecord.end_time }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Lokasi</label>
            <p class="font-medium">{{ selectedRecord.location }}</p>
          </div>
        </div>
        <div>
          <label class="text-xs text-gray-500">Output/Hasil</label>
          <p class="text-gray-600">{{ selectedRecord.output || '-' }}</p>
        </div>
        <div>
          <label class="text-xs text-gray-500">Status</label>
          <span :class="statusClass(selectedRecord.status)" class="inline-flex px-2 py-1 rounded-full text-xs font-medium">
            {{ statusLabel(selectedRecord.status) }}
          </span>
        </div>
      </div>
      <template #footer>
        <UiButton variant="outline" @click="showViewModal = false">Tutup</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
})

const toast = useToast()

interface KinerjaRecord {
  id: number
  date: string
  activity: string
  description: string
  start_time: string
  end_time: string
  location: string
  output: string
  category: string
  status: 'draft' | 'pending' | 'approved' | 'rejected'
}

// State
const showModal = ref(false)
const showViewModal = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const currentPage = ref(1)
const perPage = 10
const selectedRecord = ref<KinerjaRecord | null>(null)

const filters = ref({
  search: '',
  status: '',
  month: '',
})

const form = ref({
  date: new Date().toISOString().split('T')[0],
  category: '',
  activity: '',
  description: '',
  start_time: '08:00',
  end_time: '17:00',
  location: '',
  output: '',
})

const errors = ref({
  date: '',
  category: '',
  activity: '',
  description: '',
  start_time: '',
  end_time: '',
  location: '',
})

// Data
const records = ref<KinerjaRecord[]>([
  {
    id: 1,
    date: '2024-01-15',
    activity: 'Rapat Koordinasi Mingguan',
    description: 'Mengikuti rapat koordinasi mingguan bersama tim',
    start_time: '08:00',
    end_time: '10:00',
    location: 'Kantor',
    output: 'Mendapat instruksi untuk menyelesaikan laporan bulanan',
    category: 'Rapat',
    status: 'approved',
  },
  {
    id: 2,
    date: '2024-01-15',
    activity: 'Input Data Presensi',
    description: 'Menginput data presensi seluruh staff',
    start_time: '10:00',
    end_time: '12:00',
    location: 'Kantor',
    output: 'Data presensi berhasil diinput ke sistem',
    category: 'Administrasi',
    status: 'pending',
  },
  {
    id: 3,
    date: '2024-01-14',
    activity: 'Verifikasi Dokumen',
    description: 'Melakukan verifikasi dokumen administrasi',
    start_time: '13:00',
    end_time: '15:00',
    location: 'Kantor',
    output: '50 dokumen terverifikasi',
    category: 'Administrasi',
    status: 'approved',
  },
])

const stats = ref({
  today: 1,
  thisWeek: 5,
  pending: 1,
  thisMonth: 12,
})

const statusOptions = [
  { label: 'Semua Status', value: '' },
  { label: 'Draft', value: 'draft' },
  { label: 'Menunggu', value: 'pending' },
  { label: 'Disetujui', value: 'approved' },
  { label: 'Ditolak', value: 'rejected' },
]

const categoryOptions = [
  { label: 'Rapat', value: 'Rapat' },
  { label: 'Administrasi', value: 'Administrasi' },
  { label: 'Pelatihan', value: 'Pelatihan' },
  { label: 'Supervisi', value: 'Supervisi' },
  { label: 'Lainnya', value: 'Lainnya' },
]

const monthOptions = [
  { label: 'Semua Bulan', value: '' },
  { label: 'Januari 2024', value: '2024-01' },
  { label: 'Desember 2023', value: '2023-12' },
]

const locationOptions = [
  { label: 'Kantor', value: 'Kantor' },
  { label: 'Lapangan', value: 'Lapangan' },
  { label: 'Rumah', value: 'Rumah' },
  { label: 'Lainnya', value: 'Lainnya' },
]

// Computed
const filteredRecords = computed(() => {
  let result = records.value

  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(
      (r) =>
        r.activity.toLowerCase().includes(search) ||
        r.description?.toLowerCase().includes(search)
    )
  }

  if (filters.value.status) {
    result = result.filter((r) => r.status === filters.value.status)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredRecords.value.length / perPage))

// Methods
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    draft: 'Draft',
    pending: 'Menunggu',
    approved: 'Disetujui',
    rejected: 'Ditolak',
  }
  return labels[status] || status
}

const statusClass = (status: string) => {
  const classes: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-600',
    pending: 'bg-yellow-100 text-yellow-600',
    approved: 'bg-success-100 text-success-600',
    rejected: 'bg-danger-100 text-danger-600',
  }
  return classes[status] || ''
}

const resetFilters = () => {
  filters.value = { search: '', status: '', month: '' }
}

const openForm = () => {
  isEditing.value = false
  form.value = {
    date: new Date().toISOString().split('T')[0],
    category: '',
    activity: '',
    description: '',
    start_time: '08:00',
    end_time: '17:00',
    location: '',
    output: '',
  }
  errors.value = {
    date: '',
    category: '',
    activity: '',
    description: '',
    start_time: '',
    end_time: '',
    location: '',
  }
  showModal.value = true
}

const editRecord = (record: KinerjaRecord) => {
  isEditing.value = true
  selectedRecord.value = record
  form.value = { ...record }
  showModal.value = true
}

const viewRecord = (record: KinerjaRecord) => {
  selectedRecord.value = record
  showViewModal.value = true
}

const deleteRecord = async (id: number) => {
  if (!confirm('Yakin ingin menghapus record ini?')) return

  const index = records.value.findIndex((r) => r.id === id)
  if (index > -1) {
    records.value.splice(index, 1)
    toast.success('Record dihapus')
  }
}

const saveRecord = async () => {
  // Reset errors
  errors.value = {
    date: '',
    category: '',
    activity: '',
    description: '',
    start_time: '',
    end_time: '',
    location: '',
  }

  // Validate
  let isValid = true
  if (!form.value.date) {
    errors.value.date = 'Tanggal wajib diisi'
    isValid = false
  }
  if (!form.value.category) {
    errors.value.category = 'Kategori wajib dipilih'
    isValid = false
  }
  if (!form.value.activity) {
    errors.value.activity = 'Aktivitas wajib diisi'
    isValid = false
  }
  if (!form.value.start_time) {
    errors.value.start_time = 'Jam masuk wajib diisi'
    isValid = false
  }
  if (!form.value.end_time) {
    errors.value.end_time = 'Jam pulang wajib diisi'
    isValid = false
  }
  if (!form.value.location) {
    errors.value.location = 'Lokasi wajib dipilih'
    isValid = false
  }

  if (!isValid) return

  saving.value = true

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (isEditing.value && selectedRecord.value) {
      const index = records.value.findIndex((r) => r.id === selectedRecord.value!.id)
      if (index > -1) {
        records.value[index] = { ...form.value, id: selectedRecord.value.id, status: 'draft' }
      }
      toast.success('Record berhasil diperbarui')
    } else {
      const newRecord: KinerjaRecord = {
        ...form.value,
        id: Math.max(...records.value.map((r) => r.id)) + 1,
        status: 'draft',
      }
      records.value.unshift(newRecord)
      toast.success('Record berhasil disimpan')
    }

    showModal.value = false
  } catch (error) {
    toast.error('Gagal menyimpan record')
  } finally {
    saving.value = false
  }
}
</script>