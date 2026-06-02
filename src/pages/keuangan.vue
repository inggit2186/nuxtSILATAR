<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Keuangan</h1>
        <p class="text-gray-500 text-sm mt-1">Informasi keuangan dan reimbursemen</p>
      </div>
    </div>

    <!-- Balance Card -->
    <UiCard class="bg-gradient-to-r from-primary-500 to-primary-600 text-white border-0">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p class="text-primary-100 text-sm">Saldo Tersedia</p>
          <p class="text-4xl font-bold mt-1">{{ formatCurrency(balance.available) }}</p>
        </div>
        <div class="grid grid-cols-2 gap-4 md:gap-8 text-right">
          <div>
            <p class="text-primary-100 text-xs">Pending</p>
            <p class="font-semibold text-lg">{{ formatCurrency(balance.pending) }}</p>
          </div>
          <div>
            <p class="text-primary-100 text-xs">Total Pencairan</p>
            <p class="font-semibold text-lg">{{ formatCurrency(balance.totalWithdrawn) }}</p>
          </div>
        </div>
      </div>
    </UiCard>

    <!-- Navigation Tabs -->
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
        </button>
      </nav>
    </div>

    <!-- Tab Content: Reimbursemen -->
    <div v-if="activeTab === 'reimbursement'">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-lg font-semibold">Riwayat Reimbursemen</h2>
        <UiButton @click="showReimbursementForm = true" icon="heroicons:plus">
          Ajukan Reimbursemen
        </UiButton>
      </div>

      <div class="space-y-3">
        <UiCard v-for="item in reimbursements" :key="item.id" class="hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-4">
              <div class="w-10 h-10 rounded-full flex items-center justify-center" :class="categoryBg(item.category)">
                <Icon :name="categoryIcon(item.category)" class="w-5 h-5" :class="categoryColor(item.category)" />
              </div>
              <div>
                <p class="font-medium text-gray-900">{{ item.description }}</p>
                <p class="text-sm text-gray-500">{{ item.category }} &bull; {{ formatDate(item.date) }}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="font-semibold text-gray-900">{{ formatCurrency(item.amount) }}</p>
              <span class="text-xs px-2 py-0.5 rounded-full" :class="statusClass(item.status)">
                {{ statusLabel(item.status) }}
              </span>
            </div>
          </div>
        </UiCard>
      </div>
    </div>

    <!-- Tab Content: Gaji -->
    <div v-if="activeTab === 'salary'">
      <div class="mb-4">
        <h2 class="text-lg font-semibold">Slip Gaji</h2>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        <UiCard v-for="slip in payslips" :key="slip.id" hover class="cursor-pointer" @click="viewPayslip(slip)">
          <div class="flex justify-between items-center">
            <div>
              <p class="font-semibold text-gray-900">{{ slip.month }}</p>
              <p class="text-sm text-gray-500">{{ slip.year }}</p>
            </div>
            <div class="text-right">
              <p class="font-bold text-primary-600">{{ formatCurrency(slip.net) }}</p>
              <span class="text-xs px-2 py-0.5 rounded-full bg-success-100 text-success-700">
                {{ slip.status }}
              </span>
            </div>
          </div>
        </UiCard>
      </div>
    </div>

    <!-- Tab Content: Transfer -->
    <div v-if="activeTab === 'transfer'">
      <UiCard title="Ajukan Pencairan">
        <form @submit.prevent="submitTransfer" class="space-y-4">
          <UiInput
            v-model="transferForm.amount"
            label="Jumlah"
            type="number"
            placeholder="Masukkan jumlah pencairan"
            prefix-icon="heroicons:currency-dollar"
            :error="errors.amount"
          />

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
            <textarea
              v-model="transferForm.note"
              rows="2"
              placeholder="Keterangan pencairan"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            ></textarea>
          </div>

          <UiButton type="submit" block :loading="transferring">
            Ajukan Pencairan
          </UiButton>
        </form>
      </UiCard>
    </div>

    <!-- Reimbursement Form Modal -->
    <UiModal v-model="showReimbursementForm" title="Ajukan Reimbursemen" size="md">
      <form @submit.prevent="submitReimbursement" class="space-y-4">
        <UiSelect
          v-model="reimbursementForm.category"
          label="Kategori"
          :options="categoryOptions"
          placeholder="Pilih kategori"
          :error="errors.category"
        />

        <UiInput
          v-model="reimbursementForm.amount"
          label="Jumlah"
          type="number"
          placeholder="Masukkan jumlah"
          :error="errors.amount"
        />

        <UiInput
          v-model="reimbursementForm.date"
          label="Tanggal Transaksi"
          type="date"
          :error="errors.date"
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea
            v-model="reimbursementForm.description"
            rows="3"
            placeholder="Jelaskan detail reimbursemen..."
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          ></textarea>
        </div>

        <div class="flex justify-end gap-3 pt-4">
          <UiButton variant="outline" @click="showReimbursementForm = false">Batal</UiButton>
          <UiButton type="submit" :loading="saving">Ajukan</UiButton>
        </div>
      </form>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const toast = useToast()

const activeTab = ref('reimbursement')
const showReimbursementForm = ref(false)
const saving = ref(false)
const transferring = ref(false)

const transferForm = ref({
  amount: '',
  note: '',
})

const reimbursementForm = ref({
  category: '',
  amount: '',
  date: '',
  description: '',
})

const errors = ref({
  category: '',
  amount: '',
  date: '',
})

const balance = ref({
  available: 2500000,
  pending: 500000,
  totalWithdrawn: 15000000,
})

const tabs = [
  { id: 'reimbursement', label: 'Reimbursemen' },
  { id: 'salary', label: 'Slip Gaji' },
  { id: 'transfer', label: 'Pencairan' },
]

const categoryOptions = [
  { label: 'Biaya Obat-obatan', value: 'Obat' },
  { label: 'Biaya Transportasi', value: 'Transport' },
  { label: 'Biaya Makan', value: 'Makan' },
  { label: 'Biaya Akomodasi', value: 'Akomodasi' },
  { label: 'Biaya Komunikasi', value: 'Komunikasi' },
  { label: 'Lainnya', value: 'Lainnya' },
]

const reimbursements = ref([
  { id: 1, description: 'Obat sakit flu', category: 'Obat', amount: 150000, date: '2024-01-20', status: 'approved' },
  { id: 2, description: 'Transport ke MTsN 1', category: 'Transport', amount: 75000, date: '2024-01-18', status: 'approved' },
  { id: 3, description: 'Makan siang meeting', category: 'Makan', amount: 50000, date: '2024-01-15', status: 'pending' },
])

const payslips = ref([
  { id: 1, month: 'Januari', year: '2024', net: 8500000, status: 'Lunas' },
  { id: 2, month: 'Desember', year: '2023', net: 8200000, status: 'Lunas' },
  { id: 3, month: 'November', year: '2023', net: 8500000, status: 'Lunas' },
])

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const statusLabel = (status: string) => {
  const labels: Record<string, string> = { approved: 'Disetujui', pending: 'Menunggu', rejected: 'Ditolak' }
  return labels[status] || status
}

const statusClass = (status: string) => {
  const classes: Record<string, string> = {
    approved: 'bg-success-100 text-success-700',
    pending: 'bg-warning-100 text-warning-700',
    rejected: 'bg-danger-100 text-danger-700',
  }
  return classes[status] || ''
}

const categoryBg = (category: string) => 'bg-primary-100'
const categoryIcon = (category: string) => 'heroicons:receipt-percent'
const categoryColor = (category: string) => 'text-primary-600'

const viewPayslip = (slip: { id: number; month: string; year: string }) => {
  navigateTo('/slip-gaji')
}

const submitReimbursement = async () => {
  errors.value = { category: '', amount: '', date: '' }

  if (!reimbursementForm.value.category) { errors.value.category = 'Pilih kategori'; return }
  if (!reimbursementForm.value.amount) { errors.value.amount = 'Masukkan jumlah'; return }
  if (!reimbursementForm.value.date) { errors.value.date = 'Pilih tanggal'; return }

  saving.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))
    reimbursements.value.unshift({
      id: Math.max(...reimbursements.value.map((r) => r.id)) + 1,
      description: reimbursementForm.value.description || 'Reimbursemen',
      category: reimbursementForm.value.category,
      amount: Number(reimbursementForm.value.amount),
      date: reimbursementForm.value.date,
      status: 'pending',
    })
    toast.success('Reimbursemen diajukan')
    showReimbursementForm.value = false
  } catch {
    toast.error('Gagal提交')
  } finally {
    saving.value = false
  }
}

const submitTransfer = async () => {
  if (!transferForm.value.amount) {
    toast.error('Masukkan jumlah pencairan')
    return
  }
  transferring.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))
    toast.success('Pencairan diajukan')
    transferForm.value = { amount: '', note: '' }
  } finally {
    transferring.value = false
  }
}
</script>