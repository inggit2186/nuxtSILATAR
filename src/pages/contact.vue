<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
            Hubungi Kami
          </h1>
          <p class="text-xl text-primary-100 animate-fade-in" style="animation-delay: 0.1s">
            Kami siap membantu Anda. Silakan hubungi kami melalui saluran di bawah ini.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Info & Form -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Info -->
          <div>
            <h2 class="text-2xl font-bold mb-8">Informasi Kontak</h2>

            <div class="space-y-6">
              <div class="flex gap-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:map-pin" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Alamat</h3>
                  <p class="text-gray-600">
                    Kantor Kementerian Agama Kabupaten Tanah Datar<br />
                    Jl. Raya Batusangkar No. 123<br />
                    Batusangkar, Sumatera Barat
                  </p>
                </div>
              </div>

              <div class="flex gap-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:phone" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Telepon</h3>
                  <p class="text-gray-600">(0752) 12345</p>
                  <p class="text-gray-600">Fax: (0752) 67890</p>
                </div>
              </div>

              <div class="flex gap-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:envelope" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Email</h3>
                  <p class="text-gray-600">info@kemenagtanahdatar.cloud</p>
                  <p class="text-gray-600">humas@kemenagtanahdatar.cloud</p>
                </div>
              </div>

              <div class="flex gap-4">
                <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:clock" class="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Jam Operasional</h3>
                  <p class="text-gray-600">Senin - Jumat: 08.00 - 16.00 WIB</p>
                  <p class="text-gray-600">Sabtu - Minggu: Tutup</p>
                </div>
              </div>
            </div>

            <!-- Social Media -->
            <div class="mt-8">
              <h3 class="font-semibold text-gray-900 mb-4">Ikuti Kami</h3>
              <div class="flex gap-4">
                <a href="#" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors">
                  <Icon name="ph:facebook-logo" class="w-5 h-5" />
                </a>
                <a href="#" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors">
                  <Icon name="ph:instagram-logo" class="w-5 h-5" />
                </a>
                <a href="#" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors">
                  <Icon name="ph:twitter-logo" class="w-5 h-5" />
                </a>
                <a href="#" class="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-primary-100 hover:text-primary-600 transition-colors">
                  <Icon name="ph:youtube-logo" class="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div>
            <UiCard title="Kirim Pesan">
              <form @submit.prevent="handleSubmit" class="space-y-4">
                <div class="grid sm:grid-cols-2 gap-4">
                  <UiInput
                    v-model="form.name"
                    label="Nama Lengkap"
                    placeholder="Nama lengkap"
                    :error="errors.name"
                  />

                  <UiInput
                    v-model="form.email"
                    label="Email"
                    type="email"
                    placeholder="email@contoh.com"
                    :error="errors.email"
                  />
                </div>

                <UiInput
                  v-model="form.subject"
                  label="Subjek"
                  placeholder="Subjek pesan"
                  :error="errors.subject"
                />

                <UiSelect
                  v-model="form.category"
                  label="Kategori"
                  :options="categoryOptions"
                  placeholder="Pilih kategori"
                  :error="errors.category"
                />

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                  <textarea
                    v-model="form.message"
                    rows="5"
                    placeholder="Tulis pesan Anda di sini..."
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    :class="errors.message ? 'border-danger-500' : ''"
                  ></textarea>
                  <p v-if="errors.message" class="text-sm text-danger-600 mt-1">{{ errors.message }}</p>
                </div>

                <div v-if="serverError" class="alert alert-danger">
                  {{ serverError }}
                </div>

                <UiButton
                  type="submit"
                  block
                  :loading="loading"
                  icon="heroicons:paper-airplane"
                >
                  Kirim Pesan
                </UiButton>
              </form>
            </UiCard>
          </div>
        </div>
      </div>
    </section>

    <!-- Map -->
    <section class="h-96 bg-gray-200">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31910.854289977!2d100.62!3d-0.47!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMKwMjgnMTIuOCJTIDEwMMKwMzcnMTIuOCJF!5e0!3m2!1sen!2sid!4v1234567890"
        width="100%"
        height="100%"
        style="border:0;"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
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
  subject: '',
  category: '',
  message: '',
})

const errors = ref({
  name: '',
  email: '',
  subject: '',
  category: '',
  message: '',
})

const serverError = ref('')
const loading = ref(false)

const categoryOptions = [
  { label: 'Pertanyaan Umum', value: 'umum' },
  { label: 'Pengaduan', value: 'pengaduan' },
  { label: 'Saran/Masukan', value: 'saran' },
  { label: 'Kerjasama', value: 'kerjasama' },
  { label: 'Lainnya', value: 'lainnya' },
]

const validate = () => {
  errors.value = { name: '', email: '', subject: '', category: '', message: '' }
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

  if (!form.value.subject.trim()) {
    errors.value.subject = 'Subjek wajib diisi'
    isValid = false
  }

  if (!form.value.category) {
    errors.value.category = 'Kategori wajib dipilih'
    isValid = false
  }

  if (!form.value.message.trim()) {
    errors.value.message = 'Pesan wajib diisi'
    isValid = false
  } else if (form.value.message.length < 10) {
    errors.value.message = 'Pesan minimal 10 karakter'
    isValid = false
  }

  return isValid
}

const handleSubmit = async () => {
  serverError.value = ''

  if (!validate()) return

  loading.value = true

  try {
    const api = useApi()
    const response = await api.post('/contact', form.value)

    if (response.success) {
      toast.success('Pesan terkirim', 'Terima kasih, kami akan segera merespons pesan Anda.')
      form.value = { name: '', email: '', subject: '', category: '', message: '' }
    } else {
      serverError.value = response.message || 'Gagal mengirim pesan. Silakan coba lagi.'
    }
  } catch (error) {
    serverError.value = 'Terjadi kesalahan. Silakan coba lagi.'
  } finally {
    loading.value = false
  }
}
</script>