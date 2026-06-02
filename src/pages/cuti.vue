<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Pengajuan Cuti</h1>
        <p class="text-gray-500 text-sm mt-1">Kelola pengajuan cuti Anda</p>
      </div>
      <UiButton @click="openForm" icon="heroicons:plus">
        Ajukan Cuti
      </UiButton>
    </div>

    <!-- Summary Cards -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-primary-600">{{ summary.available }}</div>
        <div class="text-sm text-gray-500 mt-1">Cuti Tersedia</div>
        <div class="text-xs text-gray-400">hari</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-success-600">{{ summary.used }}</div>
        <div class="text-sm text-gray-500 mt-1">Sudah Digunakan</div>
        <div class="text-xs text-gray-400">hari</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-warning-600">{{ summary.pending }}</div>
        <div class="text-sm text-gray-500 mt-1">Menunggu</div>
        <div class="text-xs text-gray-400">pengajuan</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-gray-600">{{ summary.total }}</div>
        <div class="text-sm text-gray-500 mt-1">Total Hak</div>
        <div class="text-xs text-gray-400">hari/tahun</div>
      </UiCard>
    </div>

    <!-- Filter -->
    <UiCard>
      <div class="flex flex-wrap gap-4 items-center">
        <UiSelect
          v-model="filters.year"
          :options="yearOptions"
          placeholder="Tahun"
          class="w-32"
        />
        <UiSelect
          v-model="filters.status"
          :options="statusOptions"
          placeholder="Status"
          class="w-40"
        />
      </div>
    </UiCard>

    <!-- Leave Requests Table -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">No.</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Jenis Cuti</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Periode</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Durasi</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Keterangan</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(leave, index) in filteredLeaves"
              :key="leave.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4 text-sm text-gray-500">{{ index + 1 }}</td>
              <td class="py-3 px-4">
                <span class="font-medium text-gray-900">{{ leave.type }}</span>
              </td>
              <td class="py-3 px-4 text-sm">
                {{ formatDate(leave.start_date) }}<br />
                <span class="text-gray-500">s/d {{ formatDate(leave.end_date) }}</span>
              </td>
              <td class="py-3 px-4">
                <span class="text-sm">{{ leave.days }} hari</span>
              </td>
              <td class="py-3 px-4 text-sm text-gray-600 max-w-xs truncate">
                {{ leave.reason }}
              </td>
              <td class="py-3 px-4">
                <span
                  class="inline-flex px-2 py-1 rounded-full text-xs font-medium"
                  :class="statusClass(leave.status)"
                >
                  {{ statusLabel(leave.status) }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button
                    @click="viewLeave(leave)"
                    class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                    title="Detail"
                  >
                    <Icon name="heroicons:eye" class="w-5 h-5" />
                  </button>
                  <button
                    v-if="leave.status === 'pending'"
                    @click="editLeave(leave)"
                    class="p-2 text-gray-400 hover:text-warning-600 transition-colors"
                    title="Edit"
                  >
                    <Icon name="heroicons:pencil" class="w-5 h-5" />
                  </button>
                  <button
                    v-if="leave.status === 'pending'"
                    @click="cancelLeave(leave.id)"
                    class="p-2 text-gray-400 hover:text-danger-600 transition-colors"
                    title="Batal"
                  >
                    <Icon name="heroicons:x-mark" class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="filteredLeaves.length === 0" class="text-center py-12">
          <Icon name="heroicons:calendar" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Belum ada pengajuan cuti</p>
          <UiButton variant="outline" class="mt-4" @click="openForm">
            Ajukan Cuti Pertama
          </UiButton>
        </div>
      </div>
    </UiCard>

    <!-- Form Modal -->
    <UiModal
      v-model="showModal"
      :title="isEditing ? 'Edit Pengajuan Cuti' : 'Ajukan Cuti Baru'"
      size="md"
    >
      <form @submit.prevent="saveLeave" class="space-y-4">
        <UiSelect
          v-model="form.type"
          label="Jenis Cuti"
          :options="typeOptions"
          placeholder="Pilih jenis cuti"
          :error="errors.type"
          required
        />

        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.start_date"
            label="Tanggal Mulai"
            type="date"
            :error="errors.start_date"
            required
          />
          <UiInput
            v-model="form.end_date"
            label="Tanggal Selesai"
            type="date"
            :error="errors.end_date"
            required
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan/Alasan</label>
          <textarea
            v-model="form.reason"
            rows="3"
            placeholder="Jelaskan alasan pengajuan cuti..."
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
            :class="errors.reason ? 'border-danger-500' : ''"
          ></textarea>
          <p v-if="errors.reason" class="text-sm text-danger-600 mt-1">{{ errors.reason }}</p>
        </div>

        <UiInput
          v-model="form.replacement_name"
          label="Penanggung Jawab (Opsional)"
          placeholder="Nama pengganti"
        />

        <UiInput
          v-model="form.contact"
          label="Kontak Selama Cuti"
          placeholder="Nomor yang bisa dihubungi"
        />

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" type="button" @click="showModal = false">
            Batal
          </UiButton>
          <UiButton type="submit" :loading="saving">
            {{ isEditing ? 'Simpan Perubahan' : 'Ajukan' }}
          </UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Modal -->
    <UiModal v-model="showViewModal" title="Detail Pengajuan Cuti" size="md">
      <div v-if="selectedLeave" class="space-y-4">
        <div class="flex items-center gap-2 p-3 rounded-lg" :class="statusBgClass(selectedLeave.status)">
          <Icon :name="statusIcon(selectedLeave.status)" class="w-5 h-5" :class="statusIconColor(selectedLeave.status)" />
          <span class="font-medium" :class="statusTextClass(selectedLeave.status)">
            {{ statusLabel(selectedLeave.status) }}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Jenis Cuti</label>
            <p class="font-medium">{{ selectedLeave.type }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Durasi</label>
            <p class="font-medium">{{ selectedLeave.days }} hari</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Tanggal Mulai</label>
            <p class="font-medium">{{ formatDate(selectedLeave.start_date) }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Tanggal Selesai</label>
            <p class="font-medium">{{ formatDate(selectedLeave.end_date) }}</p>
          </div>
        </div>

        <div>
          <label class="text-xs text-gray-500">Alasan</label>
          <p class="text-gray-700">{{ selectedLeave.reason }}</p>
        </div>

        <div v-if="selectedLeave.rejection_note" class="p-3 bg-danger-50 rounded-lg">
          <label class="text-xs text-danger-600 font-medium">Alasan Penolakan</label>
          <p class="text-danger-700 mt-1">{{ selectedLeave.rejection_note }}</p>
        </div>

        <div class="text-xs text-gray-400">
          Diajukan pada: {{ formatDate(selectedLeave.created_at) }}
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

interface LeaveRequest {
  id: number
  type: string
  start_date: string
  end_date: string
  days: number
  reason: string
  replacement_name?: string
  contact?: string
  status: 'pending' | 'approved' | 'rejected' | 'cancelled'
  rejection_note?: string
  created_at: string
}

// State
const showModal = ref(false)
const showViewModal = ref(false)
const isEditing = ref(false)
const saving = ref(false)
const selectedLeave = ref<LeaveRequest | null>(null)

const filters = ref({
  year: '2024',
  status: '',
})

const form = ref({
  type: '',
  start_date: '',
  end_date: '',
  reason: '',
  replacement_name: '',
  contact: '',
})

const errors = ref({
  type: '',
  start_date: '',
  end_date: '',
  reason: '',
})

// Data
const leaves = ref<LeaveRequest[]>([
  {
    id: 1,
    type: 'Cuti Tahunan',
    start_date: '2024-01-20',
    end_date: '2024-01-22',
    days: 3,
    reason: 'Keperluan keluarga',
    replacement_name: 'Budi Santoso',
    contact: '081234567890',
    status: 'approved',
    created_at: '2024-01-15',
  },
  {
    id: 2,
    type: 'Cuti Sakit',
    start_date: '2024-02-10',
    end_date: '2024-02-12',
    days: 3,
    reason: 'Sakitflu dan demam',
    status: 'pending',
    created_at: '2024-02-08',
  },
])

const summary = ref({
  available: 7,
  used: 8,
  pending: 1,
  total: 15,
})

const statusOptions = [
  { label: 'Semua Status', value: '' },
  { label: 'Menunggu', value: 'pending' },
  { label: 'Disetujui', value: 'approved' },
  { label: 'Ditolak', value: 'rejected' },
  { label: 'Dibatalkan', value: 'cancelled' },
]

const yearOptions = [
  { label: '2024', value: '2024' },
  { label: '2023', value: '2023' },
]

const typeOptions = [
  { label: 'Cuti Tahunan', value: 'Cuti Tahunan' },
  { label: 'Cuti Sakit', value: 'Cuti Sakit' },
  { label: 'Cuti Besar', value: 'Cuti Besar' },
  { label: 'Cuti Melahirkan', value: 'Cuti Melahirkan' },
  { label: 'Cuti因为 Alasan Penting', value: 'Cuti karena Alasan Penting' },
]

// Computed
const filteredLeaves = computed(() => {
  let result = leaves.value

  if (filters.value.status) {
    result = result.filter((l) => l.status === filters.value.status)
  }

  return result
})

// Methods
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Menunggu',
    approved: 'Disetujui',
    rejected: 'Ditolak',
    cancelled: 'Dibatalkan',
  }
  return labels[status] || status
}

const statusClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-success-100 text-success-700',
    rejected: 'bg-danger-100 text-danger-700',
    cancelled: 'bg-gray-100 text-gray-600',
  }
  return classes[status] || ''
}

const statusBgClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-50',
    approved: 'bg-success-50',
    rejected: 'bg-danger-50',
    cancelled: 'bg-gray-50',
  }
  return classes[status] || ''
}

const statusIcon = (status: string) => {
  const icons: Record<string, string> = {
    pending: 'heroicons:clock',
    approved: 'heroicons:check-circle',
    rejected: 'heroicons:x-circle',
    cancelled: 'heroicons:x-mark',
  }
  return icons[status] || ''
}

const statusIconColor = (status: string) => {
  const colors: Record<string, string> = {
    pending: 'text-yellow-600',
    approved: 'text-success-600',
    rejected: 'text-danger-600',
    cancelled: 'text-gray-500',
  }
  return colors[status] || ''
}

const statusTextClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'text-yellow-700',
    approved: 'text-success-700',
    rejected: 'text-danger-700',
    cancelled: 'text-gray-600',
  }
  return classes[status] || ''
}

const resetForm = () => {
  form.value = {
    type: '',
    start_date: '',
    end_date: '',
    reason: '',
    replacement_name: '',
    contact: '',
  }
  errors.value = { type: '', start_date: '', end_date: '', reason: '' }
}

const openForm = () => {
  isEditing.value = false
  resetForm()
  showModal.value = true
}

const editLeave = (leave: LeaveRequest) => {
  isEditing.value = true
  selectedLeave.value = leave
  form.value = {
    type: leave.type,
    start_date: leave.start_date,
    end_date: leave.end_date,
    reason: leave.reason,
    replacement_name: leave.replacement_name || '',
    contact: leave.contact || '',
  }
  showModal.value = true
}

const viewLeave = (leave: LeaveRequest) => {
  selectedLeave.value = leave
  showViewModal.value = true
}

const cancelLeave = async (id: number) => {
  if (!confirm('Yakin ingin membatalkan pengajuan ini?')) return

  const leave = leaves.value.find((l) => l.id === id)
  if (leave) {
    leave.status = 'cancelled'
    toast.success('Pengajuan dibatalkan')
  }
}

const calculateDays = () => {
  if (form.value.start_date && form.value.end_date) {
    const start = new Date(form.value.start_date)
    const end = new Date(form.value.end_date)
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
    return diff > 0 ? diff : 0
  }
  return 0
}

const saveLeave = async () => {
  errors.value = { type: '', start_date: '', end_date: '', reason: '' }

  let isValid = true
  if (!form.value.type) {
    errors.value.type = 'Jenis cuti wajib dipilih'
    isValid = false
  }
  if (!form.value.start_date) {
    errors.value.start_date = 'Tanggal mulai wajib diisi'
    isValid = false
  }
  if (!form.value.end_date) {
    errors.value.end_date = 'Tanggal selesai wajib diisi'
    isValid = false
  }
  if (!form.value.reason.trim()) {
    errors.value.reason = 'Alasan wajib diisi'
    isValid = false
  }

  if (!isValid) return

  saving.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const days = calculateDays()

    if (isEditing.value && selectedLeave.value) {
      const index = leaves.value.findIndex((l) => l.id === selectedLeave.value!.id)
      if (index > -1) {
        leaves.value[index] = {
          ...leaves.value[index],
          ...form.value,
          days,
        }
      }
      toast.success('Pengajuan berhasil diperbarui')
    } else {
      leaves.value.unshift({
        id: Math.max(...leaves.value.map((l) => l.id)) + 1,
        ...form.value,
        days,
        status: 'pending',
        created_at: new Date().toISOString().split('T')[0],
      })
      toast.success('Pengajuan berhasil diajukan')
      summary.value.pending++
    }

    showModal.value = false
  } catch (error) {
    toast.error('Gagal menyimpan pengajuan')
  } finally {
    saving.value = false
  }
}
</script>