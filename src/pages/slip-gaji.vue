<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Slip Gaji</h1>
        <p class="text-gray-500 text-sm mt-1">Lihat dan unduh slip gaji Anda</p>
      </div>
      <UiSelect
        v-model="selectedYear"
        :options="yearOptions"
        class="w-32"
      />
    </div>

    <!-- Current Month Summary -->
    <UiCard class="bg-gradient-to-r from-primary-500 to-primary-600 text-white border-0">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p class="text-primary-100 text-sm">Gaji Bulan Ini</p>
          <h2 class="text-2xl font-bold">{{ currentPayslip?.month || 'Januari 2024' }}</h2>
          <p class="text-primary-100 text-sm mt-1">NIP: {{ user?.nip || '123456789' }}</p>
        </div>
        <div class="text-right">
          <p class="text-primary-100 text-sm">Total Gaji</p>
          <p class="text-3xl font-bold">{{ formatCurrency(currentPayslip?.total || 0) }}</p>
          <UiButton
            v-if="currentPayslip"
            variant="secondary"
            size="sm"
            class="mt-2"
            @click="downloadPayslip(currentPayslip.id)"
          >
            <Icon name="heroicons:arrow-down-tray" class="w-4 h-4 mr-2" />
            Unduh
          </UiButton>
        </div>
      </div>
    </UiCard>

    <!-- Payslip List -->
    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      <UiCard
        v-for="payslip in payslips"
        :key="payslip.id"
        hover
        class="cursor-pointer"
        :class="currentPayslip?.id === payslip.id ? 'ring-2 ring-primary-500' : ''"
        @click="selectPayslip(payslip)"
      >
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-gray-900">{{ payslip.month }}</h3>
            <p class="text-sm text-gray-500">{{ payslip.year }}</p>
          </div>
          <div class="text-right">
            <p class="font-bold text-gray-900">{{ formatCurrency(payslip.total) }}</p>
            <span
              class="inline-flex px-2 py-0.5 rounded-full text-xs font-medium"
              :class="payslip.status === 'paid' ? 'bg-success-100 text-success-700' : 'bg-yellow-100 text-yellow-700'"
            >
              {{ payslip.status === 'paid' ? 'Lunas' : 'Pending' }}
            </span>
          </div>
        </div>
      </UiCard>
    </div>

    <!-- Payslip Detail -->
    <UiCard v-if="selectedPayslip" title="Detail Slip Gaji">
      <div class="space-y-6">
        <!-- Summary -->
        <div class="flex justify-between items-center pb-4 border-b">
          <div>
            <p class="text-sm text-gray-500">Periode</p>
            <p class="font-semibold">{{ selectedPayslip.month }} {{ selectedPayslip.year }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-500">Total Bersih</p>
            <p class="text-xl font-bold text-primary-600">{{ formatCurrency(selectedPayslip.total) }}</p>
          </div>
        </div>

        <!-- Earnings -->
        <div>
          <h4 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Icon name="heroicons:arrow-trending-up" class="w-5 h-5 text-success-500" />
            Pendapatan
          </h4>
          <div class="space-y-2">
            <div v-for="item in selectedPayslip.earnings" :key="item.name" class="flex justify-between text-sm">
              <span class="text-gray-600">{{ item.name }}</span>
              <span class="font-medium text-gray-900">{{ formatCurrency(item.amount) }}</span>
            </div>
          </div>
          <div class="flex justify-between font-semibold pt-2 mt-2 border-t">
            <span>Total Pendapatan</span>
            <span class="text-success-600">{{ formatCurrency(selectedPayslip.totalEarnings) }}</span>
          </div>
        </div>

        <!-- Deductions -->
        <div>
          <h4 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Icon name="heroicons:arrow-trending-down" class="w-5 h-5 text-danger-500" />
            Potongan
          </h4>
          <div class="space-y-2">
            <div v-for="item in selectedPayslip.deductions" :key="item.name" class="flex justify-between text-sm">
              <span class="text-gray-600">{{ item.name }}</span>
              <span class="font-medium text-danger-600">-{{ formatCurrency(item.amount) }}</span>
            </div>
          </div>
          <div class="flex justify-between font-semibold pt-2 mt-2 border-t">
            <span>Total Potongan</span>
            <span class="text-danger-600">{{ formatCurrency(selectedPayslip.totalDeductions) }}</span>
          </div>
        </div>

        <!-- Net Pay -->
        <div class="bg-primary-50 rounded-lg p-4 flex justify-between items-center">
          <span class="font-semibold text-primary-900">Total Gaji Bersih</span>
          <span class="text-2xl font-bold text-primary-600">{{ formatCurrency(selectedPayslip.total) }}</span>
        </div>

        <!-- Download Button -->
        <div class="flex justify-end gap-3">
          <UiButton variant="outline" @click="printPayslip">
            <Icon name="heroicons:printer" class="w-4 h-4 mr-2" />
            Cetak
          </UiButton>
          <UiButton @click="downloadPayslip(selectedPayslip.id)">
            <Icon name="heroicons:arrow-down-tray" class="w-4 h-4 mr-2" />
            Unduh PDF
          </UiButton>
        </div>
      </div>
    </UiCard>

    <!-- Empty State -->
    <UiCard v-if="!selectedPayslip" class="text-center py-12">
      <Icon name="heroicons:document-text" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
      <p class="text-gray-500">Pilih periode untuk melihat detail slip gaji</p>
    </UiCard>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'admin',
  middleware: 'auth',
})

const toast = useToast()
const { user } = useAuth()

interface PayslipItem {
  name: string
  amount: number
}

interface Payslip {
  id: number
  month: string
  year: string
  status: 'paid' | 'pending'
  total: number
  totalEarnings: number
  totalDeductions: number
  earnings: PayslipItem[]
  deductions: PayslipItem[]
}

const selectedYear = ref('2024')
const selectedPayslipId = ref<number | null>(null)

const yearOptions = [
  { label: '2024', value: '2024' },
  { label: '2023', value: '2023' },
]

const payslips = ref<Payslip[]>([
  {
    id: 1,
    month: 'Januari',
    year: '2024',
    status: 'paid',
    total: 8500000,
    totalEarnings: 9000000,
    totalDeductions: 500000,
    earnings: [
      { name: 'Gaji Pokok', amount: 6000000 },
      { name: 'Tunjangan Keluarga', amount: 1000000 },
      { name: 'Tunjangan Transport', amount: 500000 },
      { name: 'Tunjangan Makan', amount: 500000 },
      { name: 'Tunjangan Umum', amount: 1000000 },
    ],
    deductions: [
      { name: 'Iuran BPJS Kesehatan', amount: 200000 },
      { name: 'Iuran BPJS Ketenagakerjaan', amount: 100000 },
      { name: 'Potongan Lainnya', amount: 200000 },
    ],
  },
  {
    id: 2,
    month: 'Februari',
    year: '2024',
    status: 'paid',
    total: 8500000,
    totalEarnings: 9000000,
    totalDeductions: 500000,
    earnings: [
      { name: 'Gaji Pokok', amount: 6000000 },
      { name: 'Tunjangan Keluarga', amount: 1000000 },
      { name: 'Tunjangan Transport', amount: 500000 },
      { name: 'Tunjangan Makan', amount: 500000 },
      { name: 'Tunjangan Umum', amount: 1000000 },
    ],
    deductions: [
      { name: 'Iuran BPJS Kesehatan', amount: 200000 },
      { name: 'Iuran BPJS Ketenagakerjaan', amount: 100000 },
      { name: 'Potongan Lainnya', amount: 200000 },
    ],
  },
  {
    id: 3,
    month: 'Maret',
    year: '2024',
    status: 'pending',
    total: 8500000,
    totalEarnings: 9000000,
    totalDeductions: 500000,
    earnings: [
      { name: 'Gaji Pokok', amount: 6000000 },
      { name: 'Tunjangan Keluarga', amount: 1000000 },
      { name: 'Tunjangan Transport', amount: 500000 },
      { name: 'Tunjangan Makan', amount: 500000 },
      { name: 'Tunjangan Umum', amount: 1000000 },
    ],
    deductions: [
      { name: 'Iuran BPJS Kesehatan', amount: 200000 },
      { name: 'Iuran BPJS Ketenagakerjaan', amount: 100000 },
      { name: 'Potongan Lainnya', amount: 200000 },
    ],
  },
])

const currentPayslip = computed(() => payslips.value.find((p) => p.status === 'pending'))

const selectedPayslip = computed(() => {
  if (selectedPayslipId.value) {
    return payslips.value.find((p) => p.id === selectedPayslipId.value)
  }
  return currentPayslip.value || payslips.value[0]
})

const selectPayslip = (payslip: Payslip) => {
  selectedPayslipId.value = payslip.id
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

const downloadPayslip = (id: number) => {
  toast.success('Mengunduh slip gaji...')
}

const printPayslip = () => {
  toast.info('Membuka dialog cetak...')
}
</script>