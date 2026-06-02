<template>
  <div class="space-y-6">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-12">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-3xl font-bold mb-2">Pengaduan</h1>
        <p class="text-primary-100">Sampaikan pengaduan atau keluhan Anda</p>
      </div>
    </section>

    <!-- Form Section -->
    <div class="container mx-auto px-4">
      <div class="max-w-2xl mx-auto">
        <UiCard v-if="!submitted">
          <template #header>
            <h2 class="text-lg font-semibold">Form Pengaduan</h2>
          </template>
          <form @submit.prevent="submitComplaint" class="space-y-4">
            <UiInput
              v-model="form.name"
              label="Nama Lengkap"
              placeholder="Masukkan nama"
              :error="errors.name"
              required
            />

            <UiInput
              v-model="form.email"
              label="Email"
              type="email"
              placeholder="email@contoh.com"
              :error="errors.email"
              required
            />

            <UiInput
              v-model="form.phone"
              label="Nomor HP"
              placeholder="08xxxxxxxxxx"
            />

            <UiSelect
              v-model="form.category"
              label="Kategori Pengaduan"
              :options="categoryOptions"
              placeholder="Pilih kategori"
              :error="errors.category"
              required
            />

            <UiSelect
              v-model="form.institution"
              label="Unit Kerja Terkait"
              :options="institutionOptions"
              placeholder="Pilih unit kerja"
            />

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Judul Pengaduan</label>
              <input
                v-model="form.title"
                type="text"
                placeholder="Judul singkat pengaduan"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                :class="errors.title ? 'border-danger-500' : ''"
              />
              <p v-if="errors.title" class="text-sm text-danger-600 mt-1">{{ errors.title }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Detail Pengaduan</label>
              <textarea
                v-model="form.description"
                rows="5"
                placeholder="Jelaskan detail pengaduan Anda..."
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                :class="errors.description ? 'border-danger-500' : ''"
              ></textarea>
              <p v-if="errors.description" class="text-sm text-danger-600 mt-1">{{ errors.description }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Lampiran (Opsional)</label>
              <div
                class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors cursor-pointer"
                @click="$refs.fileInput.click()"
                @dragover.prevent="dragOver = true"
                @dragleave="dragOver = false"
                @drop.prevent="handleDrop"
                :class="dragOver ? 'border-primary-500 bg-primary-50' : ''"
              >
                <Icon name="heroicons:cloud-arrow-up" class="w-10 h-10 text-gray-400 mx-auto mb-2" />
                <p class="text-sm text-gray-500">
                  Drag file di sini atau <span class="text-primary-600 font-medium">klik untuk upload</span>
                </p>
                <p class="text-xs text-gray-400 mt-1">Maks. 5MB (jpg, png, pdf)</p>
              </div>
              <input ref="fileInput" type="file" class="hidden" @change="handleFileChange" accept=".jpg,.png,.pdf" />
              <div v-if="form.attachment" class="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <Icon name="heroicons:paper-clip" class="w-4 h-4" />
                {{ form.attachment.name }}
                <button type="button" @click="form.attachment = null" class="text-danger-500 hover:text-danger-700">
                  <Icon name="heroicons:x-mark" class="w-4 h-4" />
                </button>
              </div>
            </div>

            <div v-if="serverError" class="p-3 bg-danger-50 text-danger-700 rounded-lg">
              {{ serverError }}
            </div>

            <UiButton type="submit" block :loading="submitting">
              Kirim Pengaduan
            </UiButton>
          </form>
        </UiCard>

        <!-- Success State -->
        <UiCard v-else class="text-center py-8">
          <div class="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="heroicons:check-circle" class="w-8 h-8 text-success-600" />
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">Pengaduan Terkirim!</h3>
          <p class="text-gray-500 mb-4">
            Nomor pengaduan Anda adalah<br />
            <span class="font-mono font-bold text-primary-600 text-lg">{{ complaintId }}</span>
          </p>
          <p class="text-sm text-gray-400 mb-6">
            Tim kami akan segera memproses pengaduan Anda.
          </p>
          <UiButton variant="outline" @click="resetForm">
            Kirim Pengaduan Lainnya
          </UiButton>
        </UiCard>
      </div>
    </div>

    <!-- FAQ Section -->
    <section class="py-12 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-2xl font-bold text-center mb-8">Pertanyaan Umum</h2>
        <div class="max-w-3xl mx-auto space-y-4">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="bg-white rounded-lg shadow-sm"
          >
            <button
              @click="faq.open = !faq.open"
              class="w-full flex items-center justify-between p-4 text-left"
            >
              <span class="font-medium text-gray-900">{{ faq.question }}</span>
              <Icon
                :name="faq.open ? 'heroicons:chevron-up' : 'heroicons:chevron-down'"
                class="w-5 h-5 text-gray-400"
              />
            </button>
            <div v-if="faq.open" class="px-4 pb-4 text-gray-600">
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'default',
})

const toast = useToast()

const form = ref({
  name: '',
  email: '',
  phone: '',
  category: '',
  institution: '',
  title: '',
  description: '',
  attachment: null as File | null,
})

const errors = ref({
  name: '',
  email: '',
  category: '',
  title: '',
  description: '',
})

const serverError = ref('')
const submitting = ref(false)
const submitted = ref(false)
const complaintId = ref('')
const dragOver = ref(false)

const categoryOptions = [
  { label: 'Pelayanan Publik', value: 'pelayanan' },
  { label: 'Tenaga Pendidik', value: 'pendidik' },
  { label: 'Administrasi', value: 'administrasi' },
  { label: 'Fasilitas', value: 'fasilitas' },
  { label: 'Lainnya', value: 'lainnya' },
]

const institutionOptions = [
  { label: 'Kantor Kemenag', value: 'kantor' },
  { label: 'MTsN 1 Tanah Datar', value: 'mtsn1' },
  { label: 'MTsN 2 Tanah Datar', value: 'mtsn2' },
  { label: 'MAN 1 Tanah Datar', value: 'man1' },
  { label: 'MAN 2 Tanah Datar', value: 'man2' },
  { label: 'Lainnya', value: 'lainnya' },
]

const faqs = ref([
  {
    question: 'Berapa lama proses pengaduan?',
    answer: 'Pengaduan akan diproses dalam 1-3 hari kerja. Anda akan menerima notifikasi melalui email.',
    open: false,
  },
  {
    question: 'Bagaimana jika pengaduan saya tidak diproses?',
    answer: 'Jika dalam 3 hari kerja belum ada respon, silakan hubungi langsung ke nomor hotline kami.',
    open: false,
  },
  {
    question: 'Apakah identitas saya dilindungi?',
    answer: 'Ya, kami menjaga kerahasiaan identitas pengadu sesuai dengan ketentuan perlindungan data.',
    open: false,
  },
])

const handleFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (input.files && input.files[0]) {
    form.value.attachment = input.files[0]
  }
}

const handleDrop = (e: DragEvent) => {
  dragOver.value = false
  if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
    form.value.attachment = e.dataTransfer.files[0]
  }
}

const submitComplaint = async () => {
  errors.value = { name: '', email: '', category: '', title: '', description: '' }
  serverError.value = ''

  let isValid = true

  if (!form.value.name.trim()) {
    errors.value.name = 'Nama wajib diisi'
    isValid = false
  }

  if (!form.value.email.trim()) {
    errors.value.email = 'Email wajib diisi'
    isValid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Format email tidak valid'
    isValid = false
  }

  if (!form.value.category) {
    errors.value.category = 'Kategori wajib dipilih'
    isValid = false
  }

  if (!form.value.title.trim()) {
    errors.value.title = 'Judul wajib diisi'
    isValid = false
  }

  if (!form.value.description.trim()) {
    errors.value.description = 'Detail pengaduan wajib diisi'
    isValid = false
  }

  if (!isValid) return

  submitting.value = true

  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))

    complaintId.value = `PGD-${Date.now().toString(36).toUpperCase()}`
    submitted.value = true
  } catch (error) {
    serverError.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    submitting.value = false
  }
}

const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    category: '',
    institution: '',
    title: '',
    description: '',
    attachment: null,
  }
  submitted.value = false
  complaintId.value = ''
}
</script>