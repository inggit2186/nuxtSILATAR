<template>
  <div class="theme-page-shell">
    <!-- Hero Section -->
    <section class="relative overflow-hidden py-16 lg:py-24">
      <div class="absolute inset-0 pointer-events-none">
        <div class="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div class="absolute bottom-0 right-0 w-96 h-96 bg-accent-warm/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
      </div>

      <div class="container mx-auto px-4 relative">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Left: Content -->
          <div class="animate-fade-in">
            <div class="inline-flex items-center gap-2 px-4 py-2 bg-primary-100/80 rounded-full text-sm font-medium text-primary-700 mb-6">
              <Icon name="heroicons:sparkles" class="w-4 h-4" />
              Sistem Layanan Terpadu
            </div>

            <h1 class="text-4xl md:text-5xl font-heading font-bold text-slate-900 leading-tight mb-6">
              _LAYANG SI-LATAR
              <span class="text-gradient">Kemenag Tanah Datar</span>
            </h1>

            <p class="text-lg text-gray-600 mb-8 max-w-xl">
              Melayani dengan cepat, tepat, dan transparan. Akses berbagai layanan
              governmental dalam satu platform.
            </p>

            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6 mb-8">
              <div class="text-center p-4 theme-surface rounded-xl">
                <div class="text-3xl font-bold text-primary-600">24/7</div>
                <div class="text-sm text-gray-500 mt-1">Akses Online</div>
              </div>
              <div class="text-center p-4 theme-surface rounded-xl">
                <div class="text-3xl font-bold text-primary-600">50+</div>
                <div class="text-sm text-gray-500 mt-1">Layanan</div>
              </div>
              <div class="text-center p-4 theme-surface rounded-xl">
                <div class="text-3xl font-bold text-primary-600">1000+</div>
                <div class="text-sm text-gray-500 mt-1">Pengguna</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/register" class="btn btn-primary px-6 py-3 text-base shadow-lg">
                <Icon name="heroicons:user-plus" class="w-5 h-5" />
                Daftar Sekarang
              </NuxtLink>
              <NuxtLink to="/login" class="btn btn-outline px-6 py-3 text-base">
                Masuk
              </NuxtLink>
            </div>
          </div>

          <!-- Right: Illustration -->
          <div class="hidden lg:block relative">
            <div class="relative">
              <img
                src="https://kemenagtanahdatar.cloud/v2/assets/img/hero-illustration.png"
                alt="SI-LATAR Illustration"
                class="w-full max-w-md mx-auto drop-shadow-2xl"
              />
              <!-- Floating elements -->
              <div class="absolute -top-4 -right-4 w-24 h-24 bg-accent-warm/20 rounded-full blur-2xl"></div>
              <div class="absolute -bottom-8 -left-8 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-16 bg-white/50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-heading font-bold text-slate-900 mb-4">Layanan Kami</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Various government services that can be accessed quickly and easily
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="service in services"
            :key="service.title"
            class="theme-card p-6 text-center group hover:-translate-y-1 transition-all duration-300"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-500 transition-colors">
              <Icon :name="service.icon" class="w-8 h-8 text-primary-600 group-hover:text-white transition-colors" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">{{ service.title }}</h3>
            <p class="text-sm text-gray-500">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="relative">
            <img
              src="https://kemenagtanahdatar.cloud/v2/assets/img/features.png"
              alt="Features"
              class="rounded-2xl shadow-xl"
            />
            <!-- Decorative -->
            <div class="absolute -top-6 -left-6 w-24 h-24 bg-accent-warm/20 rounded-full blur-xl"></div>
          </div>

          <div>
            <h2 class="text-3xl font-heading font-bold text-slate-900 mb-6">Kenapa Memilih SI-LATAR?</h2>

            <div class="space-y-4">
              <div
                v-for="feature in features"
                :key="feature.title"
                class="flex items-start gap-4 p-4 theme-surface rounded-xl"
              >
                <div class="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="heroicons:check" class="w-5 h-5 text-success-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-slate-900">{{ feature.title }}</h3>
                  <p class="text-sm text-gray-500 mt-1">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Siap Memulai?</h2>
        <p class="text-primary-100 mb-8 max-w-2xl mx-auto">
          Akses semua layanan dengan satu akun. Daftar sekarang dan nikmati kemudahan.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/register" class="btn bg-white text-primary-600 hover:bg-primary-50 px-6 py-3 text-base">
            <Icon name="heroicons:user-plus" class="w-5 h-5" />
            Daftar Sekarang
          </NuxtLink>
          <NuxtLink to="/login" class="btn border-2 border-white text-white hover:bg-white/10 px-6 py-3 text-base">
            Masuk
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Contact Info -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-6 theme-surface rounded-xl">
            <div class="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:map-pin" class="w-7 h-7 text-primary-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Alamat</h3>
            <p class="text-gray-500 text-sm">
              Jalan Soekarno Hatta No. 1<br />Batusangkar, Tanah Datar
            </p>
          </div>

          <div class="text-center p-6 theme-surface rounded-xl">
            <div class="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:phone" class="w-7 h-7 text-primary-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Telepon</h3>
            <p class="text-gray-500 text-sm">
              (0752) 12345<br />Fax: (0752) 67890
            </p>
          </div>

          <div class="text-center p-6 theme-surface rounded-xl">
            <div class="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:envelope" class="w-7 h-7 text-primary-600" />
            </div>
            <h3 class="font-semibold text-slate-900 mb-2">Email</h3>
            <p class="text-gray-500 text-sm">
              info@kemenagtanahdatar.go.id<br />ptsp@kemenagtanahdatar.go.id
            </p>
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

const services = [
  {
    icon: 'heroicons:document-text',
    title: 'Persuratan',
    description: 'Pengurusan surat menyurat resmi',
  },
  {
    icon: 'heroicons:banknotes',
    title: 'Keuangan',
    description: 'Layanan keuangan dan anggaran',
  },
  {
    icon: 'heroicons:user-group',
    title: 'Kepegawaian',
    description: 'Manajemen data kepegawaian',
  },
  {
    icon: 'heroicons:building-office',
    title: 'Satuan Kerja',
    description: 'Info satuan kerja Kemenag',
  },
  {
    icon: 'heroicons:chat-bubble-left-right',
    title: 'Pengaduan',
    description: 'Sampaikan pengaduan Anda',
  },
  {
    icon: 'heroicons:calendar-date-range',
    title: 'Janji Temu',
    description: 'Buat jadwal appointment',
  },
]

const features = [
  {
    title: 'Mudah Diakses',
    description: 'Akses layanan kapan saja dan di mana saja melalui perangkat apapun.',
  },
  {
    title: 'Cepat & Tepat',
    description: 'Proses layanan yang cepat dengan hasil yang akurat.',
  },
  {
    title: 'Transparan',
    description: 'Tracking status layanan secara real-time.',
  },
  {
    title: 'Aman & Terpercaya',
    description: 'Data dilindungi dengan sistem keamanan terbaru.',
  },
]
</script>