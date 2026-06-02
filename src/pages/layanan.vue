<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
            Layanan Kami
          </h1>
          <p class="text-xl text-primary-100 animate-fade-in" style="animation-delay: 0.1s">
            Berbagai layanan terpadu untuk kemudahan pengelolaan SDM
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <UiCard
            v-for="service in services"
            :key="service.id"
            hover
            class="cursor-pointer group"
            @click="navigateTo(service.path)"
          >
            <div class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-500 transition-colors">
              <Icon :name="service.icon" class="w-7 h-7 text-primary-600 group-hover:text-white transition-colors" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {{ service.title }}
            </h3>
            <p class="text-sm text-gray-500">{{ service.description }}</p>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- Alur Layanan -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">Alur Layanan</h2>
        <div class="max-w-4xl mx-auto">
          <div class="grid md:grid-cols-4 gap-4">
            <div v-for="(step, index) in steps" :key="index" class="text-center">
              <div class="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                {{ index + 1 }}
              </div>
              <h4 class="font-semibold text-gray-900 mb-2">{{ step.title }}</h4>
              <p class="text-sm text-gray-500">{{ step.description }}</p>
            </div>
          </div>
          <!-- Arrow connectors for desktop -->
          <div class="hidden md:flex justify-between max-w-3xl mx-auto -mt-24 mb-24 px-8">
            <div class="flex-1 h-0.5 bg-primary-200 relative">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-primary-200 border-r-8 border-r-transparent transform translate-x-1/2"></div>
            </div>
            <div class="flex-1 h-0.5 bg-primary-200 relative mx-4">
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-primary-200 border-r-8 border-r-transparent transform translate-x-1/2"></div>
            </div>
            <div class="flex-1 h-0.5 bg-primary-200"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 class="text-3xl font-bold mb-4">Butuh Bantuan?</h2>
          <p class="text-primary-100 mb-8 max-w-2xl mx-auto">
            Tim kami siap membantu Anda 24 jam dalam 7 hari seminggu.
            Jangan ragu untuk menghubungi kami.
          </p>
          <div class="flex flex-wrap justify-center gap-4">
            <UiButton variant="secondary" size="lg" @click="navigateTo('/contact')">
              <Icon name="heroicons:phone" class="w-5 h-5 mr-2" />
              Hubungi Kami
            </UiButton>
            <UiButton variant="outline" size="lg" class="text-white border-white hover:bg-white/10" @click="navigateTo('/login')">
              <Icon name="heroicons:arrow-right" class="w-5 h-5 mr-2" />
              Mulai Sekarang
            </UiButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const services = [
  {
    id: 1,
    title: 'Kinerja Harian',
    description: 'Catat dan laporkan kinerja harian Anda',
    icon: 'heroicons:chart-bar',
    path: '/kinerja-harian',
  },
  {
    id: 2,
    title: 'Pengajuan Cuti',
    description: 'Ajukan cuti dengan mudah dan cepat',
    icon: 'heroicons:calendar',
    path: '/cuti',
  },
  {
    id: 3,
    title: 'Slip Gaji',
    description: 'Lihat dan unduh slip gaji Anda',
    icon: 'heroicons:banknotes',
    path: '/slip-gaji',
  },
  {
    id: 4,
    title: 'Konsultasi',
    description: 'Ajukan konsultasi ke atasan',
    icon: 'heroicons:chat-bubble-left-right',
    path: '/konsultasi',
  },
  {
    id: 5,
    title: 'Profile',
    description: 'Kelola data profil Anda',
    icon: 'heroicons:user',
    path: '/profile',
  },
  {
    id: 6,
    title: 'Persuratan',
    description: 'Layanan surat-menyurat',
    icon: 'heroicons:document-text',
    path: '/persuratan',
  },
  {
    id: 7,
    title: 'Keuangan',
    description: 'Informasi keuangan dan reimbursemen',
    icon: 'heroicons:credit-card',
    path: '/keuangan',
  },
  {
    id: 8,
    title: 'Pengaduan',
    description: 'Sampaikan pengaduan Anda',
    icon: 'heroicons:exclamation-circle',
    path: '/pengaduan',
  },
]

const steps = [
  { title: 'Login', description: 'Masuk dengan akun Anda' },
  { title: 'Pilih Layanan', description: 'Pilih layanan yang dibutuhkan' },
  { title: 'Isi Form', description: 'Lengkapi data yang diperlukan' },
  { title: 'Proses', description: 'Data diproses oleh sistem' },
]
</script>