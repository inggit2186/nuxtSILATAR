<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Konsultasi</h1>
        <p class="text-gray-500 text-sm mt-1">Ajukan konsultasi kepada atasan</p>
      </div>
      <UiButton @click="openForm" icon="heroicons:plus">
        Ajukan Konsultasi
      </UiButton>
    </div>

    <!-- Stats -->
    <div class="grid sm:grid-cols-3 gap-4">
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-primary-600">{{ stats.total }}</div>
        <div class="text-sm text-gray-500 mt-1">Total Pengajuan</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-success-600">{{ stats.scheduled }}</div>
        <div class="text-sm text-gray-500 mt-1">Terjadwal</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-warning-600">{{ stats.pending }}</div>
        <div class="text-sm text-gray-500 mt-1">Menunggu</div>
      </UiCard>
    </div>

    <!-- Consultation List -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Topik</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Tanggal</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Waktu</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Konsultan</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="consultation in consultations"
              :key="consultation.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4">
                <div class="font-medium text-gray-900">{{ consultation.topic }}</div>
                <div class="text-sm text-gray-500">{{ consultation.description?.substring(0, 50) }}...</div>
              </td>
              <td class="py-3 px-4 text-sm">{{ formatDate(consultation.date) }}</td>
              <td class="py-3 px-4 text-sm">{{ consultation.time }}</td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-primary-600 text-xs font-medium">{{ consultation.consultant?.charAt(0) }}</span>
                  </div>
                  <span class="text-sm">{{ consultation.consultant }}</span>
                </div>
              </td>
              <td class="py-3 px-4">
                <span
                  class="inline-flex px-2 py-1 rounded-full text-xs font-medium"
                  :class="statusClass(consultation.status)"
                >
                  {{ statusLabel(consultation.status) }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button
                    @click="viewConsultation(consultation)"
                    class="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                  >
                    <Icon name="heroicons:eye" class="w-5 h-5" />
                  </button>
                  <a
                    v-if="consultation.status === 'scheduled'"
                    :href="consultation.meet_link || '#'"
                    target="_blank"
                    class="p-2 text-gray-400 hover:text-success-600 transition-colors"
                    title="Join Meeting"
                  >
                    <Icon name="heroicons:video-camera" class="w-5 h-5" />
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="consultations.length === 0" class="text-center py-12">
          <Icon name="heroicons:chat-bubble-left-right" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Belum ada pengajuan konsultasi</p>
          <UiButton variant="outline" class="mt-4" @click="openForm">
            Ajukan Konsultasi
          </UiButton>
        </div>
      </div>
    </UiCard>

    <!-- Form Modal -->
    <UiModal v-model="showModal" title="Ajukan Konsultasi" size="md">
      <form @submit.prevent="submitConsultation" class="space-y-4">
        <UiInput
          v-model="form.topic"
          label="Topik Konsultasi"
          placeholder="Judul/topik yang ingin dibahas"
          :error="errors.topic"
          required
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea
            v-model="form.description"
            rows="3"
            placeholder="Jelaskan detail topik yang ingin dikonsultasikan..."
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
          ></textarea>
        </div>

        <UiSelect
          v-model="form.consultant"
          label="Konsultan"
          :options="consultantOptions"
          placeholder="Pilih konsultan"
          :error="errors.consultant"
          required
        />

        <div class="grid sm:grid-cols-2 gap-4">
          <UiInput
            v-model="form.date"
            label="Tanggal"
            type="date"
            :error="errors.date"
            required
          />
          <UiSelect
            v-model="form.time"
            label="Waktu"
            :options="timeOptions"
            placeholder="Pilih waktu"
            :error="errors.time"
            required
          />
        </div>

        <UiSelect
          v-model="form.method"
          label="Metode"
          :options="methodOptions"
          placeholder="Pilih metode"
          required
        />

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" type="button" @click="showModal = false">
            Batal
          </UiButton>
          <UiButton type="submit" :loading="saving">
            Ajukan
          </UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Modal -->
    <UiModal v-model="showViewModal" title="Detail Konsultasi" size="md">
      <div v-if="selectedConsultation" class="space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold text-lg">{{ selectedConsultation.topic }}</h3>
          <span :class="statusClass(selectedConsultation.status)" class="inline-flex px-3 py-1 rounded-full text-sm font-medium">
            {{ statusLabel(selectedConsultation.status) }}
          </span>
        </div>

        <p class="text-gray-600">{{ selectedConsultation.description }}</p>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Konsultan</label>
            <p class="font-medium">{{ selectedConsultation.consultant }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Metode</label>
            <p class="font-medium">{{ selectedConsultation.method }}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs text-gray-500">Tanggal</label>
            <p class="font-medium">{{ formatDate(selectedConsultation.date) }}</p>
          </div>
          <div>
            <label class="text-xs text-gray-500">Waktu</label>
            <p class="font-medium">{{ selectedConsultation.time }}</p>
          </div>
        </div>

        <div v-if="selectedConsultation.notes" class="p-3 bg-gray-50 rounded-lg">
          <label class="text-xs text-gray-500">Catatan</label>
          <p class="text-gray-700 mt-1">{{ selectedConsultation.notes }}</p>
        </div>

        <a
          v-if="selectedConsultation.status === 'scheduled' && selectedConsultation.meet_link"
          :href="selectedConsultation.meet_link"
          target="_blank"
          class="btn btn-primary w-full text-center"
        >
          <Icon name="heroicons:video-camera" class="w-5 h-5 mr-2 inline" />
          Join Meeting
        </a>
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

interface Consultation {
  id: number
  topic: string
  description: string
  consultant: string
  date: string
  time: string
  method: string
  status: 'pending' | 'scheduled' | 'completed' | 'cancelled'
  meet_link?: string
  notes?: string
}

const showModal = ref(false)
const showViewModal = ref(false)
const saving = ref(false)
const selectedConsultation = ref<Consultation | null>(null)

const form = ref({
  topic: '',
  description: '',
  consultant: '',
  date: '',
  time: '',
  method: 'online',
})

const errors = ref({
  topic: '',
  consultant: '',
  date: '',
  time: '',
})

const consultations = ref<Consultation[]>([
  {
    id: 1,
    topic: 'Supervisi Kinerja Bulanan',
    description: 'Pembahasan progress kinerja dan evaluasi targets bulanan',
    consultant: 'Drs. H. Muslim, M.Si',
    date: '2024-01-25',
    time: '09:00 - 10:00',
    method: 'Online',
    status: 'scheduled',
    meet_link: 'https://meet.google.com/abc-defg-hij',
  },
  {
    id: 2,
    topic: 'Konsultasi Pengembangan Karir',
    description: 'Pembahasan rencana pengembangan karir dan pelatihan',
    consultant: 'H. Abbas, S.Ag, M.M',
    date: '2024-01-28',
    time: '14:00 - 15:00',
    method: 'Offline',
    status: 'pending',
  },
  {
    id: 3,
    topic: 'Evaluasi Program Kerja',
    description: 'Review dan evaluasi program kerja yang telah berjalan',
    consultant: 'Drs. H. Anwar',
    date: '2024-01-15',
    time: '10:00 - 11:00',
    method: 'Online',
    status: 'completed',
    notes: 'Akan dilakukan follow up dalam 2 minggu',
  },
])

const stats = ref({
  total: 3,
  scheduled: 1,
  pending: 1,
})

const consultantOptions = [
  { label: 'Drs. H. Muslim, M.Si (Kepala Kantor)', value: 'Drs. H. Muslim, M.Si' },
  { label: 'H. Abbas, S.Ag, M.M (Kasubag TU)', value: 'H. Abbas, S.Ag, M.M' },
  { label: 'Drs. H. Anwar (Kasi PA)', value: 'Drs. H. Anwar' },
  { label: 'Hj. Nurhayati, S.Pd (Kasi PD)', value: 'Hj. Nurhayati, S.Pd' },
]

const timeOptions = [
  { label: '08:00 - 09:00', value: '08:00 - 09:00' },
  { label: '09:00 - 10:00', value: '09:00 - 10:00' },
  { label: '10:00 - 11:00', value: '10:00 - 11:00' },
  { label: '13:00 - 14:00', value: '13:00 - 14:00' },
  { label: '14:00 - 15:00', value: '14:00 - 15:00' },
  { label: '15:00 - 16:00', value: '15:00 - 16:00' },
]

const methodOptions = [
  { label: 'Online (Google Meet)', value: 'Online' },
  { label: 'Offline (Tatap Muka)', value: 'Offline' },
]

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    pending: 'Menunggu',
    scheduled: 'Terjadwal',
    completed: 'Selesai',
    cancelled: 'Dibatalkan',
  }
  return labels[status] || status
}

const statusClass = (status: string) => {
  const classes: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    scheduled: 'bg-primary-100 text-primary-700',
    completed: 'bg-success-100 text-success-700',
    cancelled: 'bg-gray-100 text-gray-600',
  }
  return classes[status] || ''
}

const openForm = () => {
  form.value = {
    topic: '',
    description: '',
    consultant: '',
    date: '',
    time: '',
    method: 'online',
  }
  errors.value = { topic: '', consultant: '', date: '', time: '' }
  showModal.value = true
}

const viewConsultation = (consultation: Consultation) => {
  selectedConsultation.value = consultation
  showViewModal.value = true
}

const submitConsultation = async () => {
  errors.value = { topic: '', consultant: '', date: '', time: '' }

  let isValid = true
  if (!form.value.topic.trim()) {
    errors.value.topic = 'Topik wajib diisi'
    isValid = false
  }
  if (!form.value.consultant) {
    errors.value.consultant = 'Konsultan wajib dipilih'
    isValid = false
  }
  if (!form.value.date) {
    errors.value.date = 'Tanggal wajib dipilih'
    isValid = false
  }
  if (!form.value.time) {
    errors.value.time = 'Waktu wajib dipilih'
    isValid = false
  }

  if (!isValid) return

  saving.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    consultations.value.unshift({
      id: Math.max(...consultations.value.map((c) => c.id)) + 1,
      topic: form.value.topic,
      description: form.value.description,
      consultant: form.value.consultant,
      date: form.value.date,
      time: form.value.time,
      method: form.value.method,
      status: 'pending',
    })

    stats.value.total++
    stats.value.pending++

    toast.success('Konsultasi berhasil diajukan')
    showModal.value = false
  } catch (error) {
    toast.error('Gagal mengajukan konsultasi')
  } finally {
    saving.value = false
  }
}
</script>