<template>
  <div class="space-y-6">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-12">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-3xl font-bold mb-2">Unit Kerja</h1>
        <p class="text-primary-100">Informasi unit kerja di Lingkungan Kemenag Tanah Datar</p>
      </div>
    </section>

    <!-- Units Grid -->
    <div class="container mx-auto px-4">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UiCard
          v-for="unit in units"
          :key="unit.id"
          hover
          class="cursor-pointer"
          @click="showDetail(unit)"
        >
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" :class="unit.bgColor">
              <Icon :name="unit.icon" class="w-6 h-6" :class="unit.iconColor" />
            </div>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">{{ unit.name }}</h3>
              <p class="text-sm text-gray-500 mt-1">{{ unit.description }}</p>
              <div class="flex items-center gap-2 mt-2">
                <span class="text-xs text-gray-400">{{ unit.staff_count }} Staff</span>
              </div>
            </div>
          </div>
        </UiCard>
      </div>
    </div>

    <!-- Detail Modal -->
    <UiModal v-model="showModal" :title="selectedUnit?.name || ''" size="lg">
      <div v-if="selectedUnit" class="space-y-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-xl flex items-center justify-center" :class="selectedUnit.bgColor">
            <Icon :name="selectedUnit.icon" class="w-8 h-8" :class="selectedUnit.iconColor" />
          </div>
          <div>
            <h3 class="text-xl font-bold">{{ selectedUnit.name }}</h3>
            <p class="text-gray-500">{{ selectedUnit.description }}</p>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="p-4 bg-gray-50 rounded-lg">
            <label class="text-xs text-gray-500">Jumlah Staff</label>
            <p class="font-semibold text-lg">{{ selectedUnit.staff_count }}</p>
          </div>
          <div class="p-4 bg-gray-50 rounded-lg">
            <label class="text-xs text-gray-500">Jumlah Pegawai</label>
            <p class="font-semibold text-lg">{{ selectedUnit.employee_count }}</p>
          </div>
        </div>

        <div>
          <h4 class="font-semibold text-gray-900 mb-3">Tugas Pokok</h4>
          <ul class="space-y-2">
            <li
              v-for="(task, index) in selectedUnit.tasks"
              :key="index"
              class="flex items-start gap-2 text-gray-600"
            >
              <Icon name="heroicons:check" class="w-5 h-5 text-success-500 mt-0.5 flex-shrink-0" />
              {{ task }}
            </li>
          </ul>
        </div>

        <div v-if="selectedUnit.head">
          <h4 class="font-semibold text-gray-900 mb-3">Pimpinan</h4>
          <div class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
            <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <span class="text-primary-600 font-bold">{{ selectedUnit.head.charAt(0) }}</span>
            </div>
            <div>
              <p class="font-medium text-gray-900">{{ selectedUnit.head }}</p>
              <p class="text-sm text-gray-500">{{ selectedUnit.position }}</p>
            </div>
          </div>
        </div>
      </div>
      <template #footer>
        <UiButton variant="outline" @click="showModal = false">Tutup</UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

interface Unit {
  id: number
  name: string
  description: string
  icon: string
  bgColor: string
  iconColor: string
  staff_count: number
  employee_count: number
  tasks: string[]
  head?: string
  position?: string
}

const showModal = ref(false)
const selectedUnit = ref<Unit | null>(null)

const units = ref<Unit[]>([
  {
    id: 1,
    name: 'Bagian Tata Usaha',
    description: 'Mengelola administrasi umum dan kepegawaian',
    icon: 'heroicons:building-office',
    bgColor: 'bg-primary-100',
    iconColor: 'text-primary-600',
    staff_count: 8,
    employee_count: 12,
    tasks: [
      'Mengelola surat masuk dan keluar',
      'Mengelola arsip dokumen',
      'Mengelola kepegawaian',
      'Menyusun laporan kegiatan',
    ],
    head: 'H. Abbas, S.Ag, M.M',
    position: 'Kasubag TU',
  },
  {
    id: 2,
    name: 'Seksi Pendidikan Agama',
    description: 'Mengelola pendidikan agama Islam di madrasah',
    icon: 'heroicons:academic-cap',
    bgColor: 'bg-success-100',
    iconColor: 'text-success-600',
    staff_count: 5,
    employee_count: 8,
    tasks: [
      'Pembinaan madrasah',
      'Pengembangan kurikulum',
      'Pelatihan guru',
      'Evaluasi pendidikan',
    ],
    head: 'Drs. H. Anwar',
    position: 'Kasi PA',
  },
  {
    id: 3,
    name: 'Seksi Pendidikan Diniyah',
    description: 'Mengelola pendidikan diniyah dan nonformal',
    icon: 'heroicons:book-open',
    bgColor: 'bg-warning-100',
    iconColor: 'text-warning-600',
    staff_count: 4,
    employee_count: 6,
    tasks: [
      'Pembinaan TPQ',
      'Pengembangan pendidikan diniyah',
      'Pelatihan ustadz',
      'Sertifikasi TPQ',
    ],
    head: 'Hj. Nurhayati, S.Pd',
    position: 'Kasi PD',
  },
  {
    id: 4,
    name: 'Seksi Bukan Islam',
    description: 'Mengelola urusan agama Hindu, Budha, Kristen, Katolik',
    icon: 'heroicons:globe-alt',
    bgColor: 'bg-purple-100',
    iconColor: 'text-purple-600',
    staff_count: 3,
    employee_count: 4,
    tasks: [
      'Pembinaan agama Hindu',
      'Pembinaan agama Budha',
      'Pembinaan agama Kristen',
      'Pembinaan agama Katolik',
    ],
  },
  {
    id: 5,
    name: 'Seksi Zakat dan Wakaf',
    description: 'Mengelola zakat, infaq, dan wakaf',
    icon: 'heroicons:banknotes',
    bgColor: 'bg-info-100',
    iconColor: 'text-info-600',
    staff_count: 4,
    employee_count: 5,
    tasks: [
      'Penghimpunan zakat',
      'Penyaluran zakat',
      'Pengelolaan wakaf',
      'Pemberdayaan mustahik',
    ],
  },
  {
    id: 6,
    name: 'Seksi Bimbingan Masyarakat Islam',
    description: 'Mengelola urussan kemasjidan dan perdata islam',
    icon: 'heroicons:home',
    bgColor: 'bg-danger-100',
    iconColor: 'text-danger-600',
    staff_count: 4,
    employee_count: 5,
    tasks: [
      'Pembinaan masjid',
      'Pengelolaan perdata Islam',
      'Pengurusan wakaf',
      'Sertifikasi penyuluh',
    ],
  },
])

const showDetail = (unit: Unit) => {
  selectedUnit.value = unit
  showModal.value = true
}
</script>