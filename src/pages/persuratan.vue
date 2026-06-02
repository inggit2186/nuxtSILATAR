<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Persuratan</h1>
        <p class="text-gray-500 text-sm mt-1">Kelola surat masuk dan surat keluar</p>
      </div>
      <div class="flex gap-2">
        <UiButton variant="outline" @click="showIncomingModal = true">
          <Icon name="heroicons:inbox-arrow-down" class="w-4 h-4 mr-2" />
          Surat Masuk
        </UiButton>
        <UiButton @click="showOutgoingForm = true">
          <Icon name="heroicons:paper-airplane" class="w-4 h-4 mr-2" />
          Surat Keluar
        </UiButton>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid sm:grid-cols-4 gap-4">
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-primary-600">{{ stats.incoming }}</div>
        <div class="text-sm text-gray-500 mt-1">Surat Masuk</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-success-600">{{ stats.outgoing }}</div>
        <div class="text-sm text-gray-500 mt-1">Surat Keluar</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-warning-600">{{ stats.pending }}</div>
        <div class="text-sm text-gray-500 mt-1">Pending</div>
      </UiCard>
      <UiCard class="text-center">
        <div class="text-3xl font-bold text-gray-600">{{ stats.processed }}</div>
        <div class="text-sm text-gray-500 mt-1">Diproses</div>
      </UiCard>
    </div>

    <!-- Tabs -->
    <div class="border-b border-gray-200">
      <nav class="flex gap-4">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          class="pb-3 px-1 border-b-2 font-medium text-sm transition-colors"
          :class="activeTab === tab.id
            ? 'border-primary-500 text-primary-600'
            : 'border-transparent text-gray-500 hover:text-gray-700'"
        >
          {{ tab.label }}
          <span
            class="ml-2 px-2 py-0.5 rounded-full text-xs"
            :class="activeTab === tab.id ? 'bg-primary-100 text-primary-600' : 'bg-gray-100'"
          >
            {{ tab.count }}
          </span>
        </button>
      </nav>
    </div>

    <!-- Letters Table -->
    <UiCard>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200">
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">No. Surat</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Perihal</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Tanggal</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Pengirim</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Status</th>
              <th class="text-left py-3 px-4 font-semibold text-gray-600 text-sm">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="letter in filteredLetters"
              :key="letter.id"
              class="border-b border-gray-100 hover:bg-gray-50"
            >
              <td class="py-3 px-4 font-mono text-sm">{{ letter.number }}</td>
              <td class="py-3 px-4">
                <div class="font-medium text-gray-900">{{ letter.subject }}</div>
              </td>
              <td class="py-3 px-4 text-sm text-gray-600">{{ formatDate(letter.date) }}</td>
              <td class="py-3 px-4 text-sm">{{ letter.sender }}</td>
              <td class="py-3 px-4">
                <span
                  class="inline-flex px-2 py-1 rounded-full text-xs font-medium"
                  :class="statusClass(letter.status)"
                >
                  {{ statusLabel(letter.status) }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex gap-2">
                  <button
                    @click="viewLetter(letter)"
                    class="p-2 text-gray-400 hover:text-primary-600"
                  >
                    <Icon name="heroicons:eye" class="w-5 h-5" />
                  </button>
                  <button
                    class="p-2 text-gray-400 hover:text-primary-600"
                    @click="downloadLetter(letter)"
                  >
                    <Icon name="heroicons:arrow-down-tray" class="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="filteredLetters.length === 0" class="text-center py-12">
          <Icon name="heroicons:document" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Belum ada surat</p>
        </div>
      </div>
    </UiCard>

    <!-- Incoming Letter Modal -->
    <UiModal v-model="showIncomingModal" title="Daftar Surat Masuk" size="lg">
      <div class="space-y-4">
        <div
          v-for="letter in incomingLetters"
          :key="letter.id"
          class="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
          @click="viewLetter(letter)"
        >
          <div class="flex justify-between items-start">
            <div>
              <p class="font-medium text-gray-900">{{ letter.subject }}</p>
              <p class="text-sm text-gray-500">No: {{ letter.number }}</p>
            </div>
            <span class="text-xs text-gray-400">{{ formatDate(letter.date) }}</span>
          </div>
        </div>
      </div>
    </UiModal>

    <!-- Outgoing Letter Form Modal -->
    <UiModal v-model="showOutgoingForm" title="Buat Surat Keluar" size="md">
      <form @submit.prevent="submitLetter" class="space-y-4">
        <UiInput
          v-model="form.number"
          label="Nomor Surat"
          placeholder="001/XXX/2024"
          :error="errors.number"
        />

        <UiInput
          v-model="form.subject"
          label="Perihal"
          placeholder="Perihal surat"
          :error="errors.subject"
        />

        <UiSelect
          v-model="form.type"
          label="Jenis Surat"
          :options="typeOptions"
          placeholder="Pilih jenis"
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Tujuan</label>
          <textarea
            v-model="form.receiver"
            rows="2"
            placeholder="Tujuan surat"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          ></textarea>
        </div>

        <UiInput
          v-model="form.date"
          label="Tanggal"
          type="date"
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
          <textarea
            v-model="form.description"
            rows="3"
            placeholder="Deskripsi surat"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          ></textarea>
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" @click="showOutgoingForm = false">Batal</UiButton>
          <UiButton type="submit" :loading="saving">Kirim</UiButton>
        </div>
      </form>
    </UiModal>

    <!-- View Letter Modal -->
    <UiModal v-model="showViewModal" :title="viewingLetter?.subject || ''" size="lg">
      <div v-if="viewingLetter" class="space-y-4">
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <label class="text-gray-500">Nomor Surat</label>
            <p class="font-medium">{{ viewingLetter.number }}</p>
          </div>
          <div>
            <label class="text-gray-500">Tanggal</label>
            <p class="font-medium">{{ formatDate(viewingLetter.date) }}</p>
          </div>
          <div>
            <label class="text-gray-500">Pengirim/Penerima</label>
            <p class="font-medium">{{ viewingLetter.sender }}</p>
          </div>
          <div>
            <label class="text-gray-500">Status</label>
            <span :class="statusClass(viewingLetter.status)" class="inline-flex px-2 py-1 rounded-full text-xs font-medium">
              {{ statusLabel(viewingLetter.status) }}
            </span>
          </div>
        </div>
        <div class="border-t pt-4">
          <label class="text-gray-500 text-sm">Keterangan</label>
          <p class="mt-1">{{ viewingLetter.description || '-' }}</p>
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
  layout: 'default',
})

const toast = useToast()

interface Letter {
  id: number
  number: string
  subject: string
  date: string
  sender: string
  status: 'new' | 'processed' | 'completed'
  type: string
  description?: string
  direction: 'incoming' | 'outgoing'
}

const activeTab = ref<'all' | 'incoming' | 'outgoing'>('all')
const showIncomingModal = ref(false)
const showOutgoingForm = ref(false)
const showViewModal = ref(false)
const saving = ref(false)
const viewingLetter = ref<Letter | null>(null)

const form = ref({
  number: '',
  subject: '',
  type: '',
  receiver: '',
  date: new Date().toISOString().split('T')[0],
  description: '',
})

const errors = ref({
  number: '',
  subject: '',
})

const typeOptions = [
  { label: 'Surat Biasa', value: 'Biasa' },
  { label: 'Surat Edaran', value: 'Edaran' },
  { label: 'Surat Undangan', value: 'Undangan' },
  { label: 'Surat Pemberitahuan', value: 'Pemberitahuan' },
  { label: 'Surat Keputusan', value: 'Keputusan' },
  { label: 'Lainnya', value: 'Lainnya' },
]

const letters = ref<Letter[]>([
  {
    id: 1,
    number: '001/PA.01/01/2024',
    subject: 'Pemberitahuan Libur Nasional',
    date: '2024-01-15',
    sender: 'Kementerian Agama RI',
    status: 'processed',
    type: 'Edaran',
    description: 'Pemberitahuan libur nasional tahun 2024',
    direction: 'incoming',
  },
  {
    id: 2,
    number: '002/Kan.01/01/2024',
    subject: 'Undangan Rapat Koordinasi',
    date: '2024-01-14',
    sender: 'Kantor Kemenag Tanah Datar',
    status: 'new',
    type: 'Undangan',
    direction: 'outgoing',
  },
  {
    id: 3,
    number: '003/PA.02/01/2024',
    subject: 'Permohonan Cuti Guru',
    date: '2024-01-12',
    sender: 'MTsN 1 Tanah Datar',
    status: 'completed',
    type: 'Biasa',
    direction: 'incoming',
  },
])

const stats = ref({
  incoming: 5,
  outgoing: 3,
  pending: 2,
  processed: 6,
})

const tabs = computed(() => [
  { id: 'all' as const, label: 'Semua', count: letters.value.length },
  { id: 'incoming' as const, label: 'Surat Masuk', count: stats.value.incoming },
  { id: 'outgoing' as const, label: 'Surat Keluar', count: stats.value.outgoing },
])

const filteredLetters = computed(() => {
  if (activeTab.value === 'all') return letters.value
  return letters.value.filter((l) => l.direction === activeTab.value)
})

const incomingLetters = computed(() => letters.value.filter((l) => l.direction === 'incoming'))

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = {
    new: 'Baru',
    processed: 'Diproses',
    completed: 'Selesai',
  }
  return labels[status] || status
}

const statusClass = (status: string) => {
  const classes: Record<string, string> = {
    new: 'bg-primary-100 text-primary-700',
    processed: 'bg-warning-100 text-warning-700',
    completed: 'bg-success-100 text-success-700',
  }
  return classes[status] || ''
}

const viewLetter = (letter: Letter) => {
  viewingLetter.value = letter
  showIncomingModal.value = false
  showViewModal.value = true
}

const downloadLetter = (letter: Letter) => {
  toast.success('Mengunduh surat...')
}

const submitLetter = async () => {
  errors.value = { number: '', subject: '' }

  if (!form.value.number.trim()) {
    errors.value.number = 'Nomor surat wajib diisi'
    return
  }
  if (!form.value.subject.trim()) {
    errors.value.subject = 'Perihal wajib diisi'
    return
  }

  saving.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 500))

    letters.value.unshift({
      id: Math.max(...letters.value.map((l) => l.id)) + 1,
      number: form.value.number,
      subject: form.value.subject,
      date: form.value.date,
      sender: form.value.receiver || '-',
      status: 'new',
      type: form.value.type,
      description: form.value.description,
      direction: 'outgoing',
    })

    stats.value.outgoing++
    toast.success('Surat berhasil dibuat')
    showOutgoingForm.value = false
    form.value = { number: '', subject: '', type: '', receiver: '', date: new Date().toISOString().split('T')[0], description: '' }
  } catch (error) {
    toast.error('Gagal membuat surat')
  } finally {
    saving.value = false
  }
}
</script>