<template>
  <div class="animate-fade-in">
    <!-- Hero -->
    <section class="bg-gradient-to-br from-primary-50 to-white py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Tentang SI-LATAR</h1>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Sistem Layanan Terpadu Kementerian Agama Kabupaten Tanah Datar
          </p>
        </div>
      </div>
    </section>

    <!-- Visi Misi -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-12">
          <!-- Visi -->
          <div class="bg-primary-50 rounded-2xl p-8">
            <div class="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center mb-6">
              <Icon name="heroicons:eye" class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Visi</h2>
            <p class="text-gray-600 leading-relaxed">
              "Terbangunnya Masyarakat yang Salih dan Salamah melalui Penanaman Nilai Keagamaan,
              Peningkatan Mutu Pendidian, dan Penguatan Moderasi Beragama"
            </p>
          </div>

          <!-- Misi -->
          <div class="bg-secondary-50 rounded-2xl p-8">
            <div class="w-14 h-14 bg-secondary-500 rounded-xl flex items-center justify-center mb-6">
              <Icon name="heroicons:flag" class="w-7 h-7 text-white" />
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Misi</h2>
            <ul class="space-y-3 text-gray-600">
              <li class="flex items-start gap-3">
                <Icon name="heroicons:check-circle" class="w-5 h-5 text-secondary-500 mt-0.5 flex-shrink-0" />
                Meningkatkan kualitas dan kuantitas pendidikan keagamaan
              </li>
              <li class="flex items-start gap-3">
                <Icon name="heroicons:check-circle" class="w-5 h-5 text-secondary-500 mt-0.5 flex-shrink-0" />
                Memperkuat moderation beragama di masyarakat
              </li>
              <li class="flex items-start gap-3">
                <Icon name="heroicons:check-circle" class="w-5 h-5 text-secondary-500 mt-0.5 flex-shrink-0" />
                Meningkatkan kualitas pelayanan publik
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Tentang Kami -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-6">Tentang Kami</h2>
            <div class="space-y-4 text-gray-600">
              <p>
                SI-LATAR (Sistem Layanan Terpadu) adalah platform digital yang dikembangkan
                oleh Kantor Kementerian Agama Kabupaten Tanah Datar untuk memberikan
                layanan terbaik kepada masyarakat.
              </p>
              <p>
                Dengan sistem ini, masyarakat dapat mengakses berbagai layanan keagamaan
                dan administrative secara online, mulai dari pengurusan surat menyurat,
                informasi pendidikan, hingga pengaduan masyarakat.
              </p>
              <p>
                Kami berkomitmen untuk terus meningkatkan kualitas layanan dan
                kemudahan akses bagi seluruh masyarakat Kabupaten Tanah Datar.
              </p>
            </div>
          </div>
          <div class="relative">
            <img
              src="https://kemenagtanahdatar.cloud/v2/assets/img/kemenag.jpg"
              alt="Kantor Kemenag Tanah Datar"
              class="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Struktur Organisasi -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">Struktur Organisasi</h2>
          <p class="text-gray-600">Kepemimpinan Kantor Kementerian Agama Kabupaten Tanah Datar</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <UiCard class="text-center">
            <div class="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:user" class="w-10 h-10 text-primary-600" />
            </div>
            <h3 class="font-semibold text-gray-900">Kepala Kantor</h3>
            <p class="text-sm text-gray-500 mt-1">Drs. H. Muslim, M.Si</p>
          </UiCard>

          <UiCard class="text-center">
            <div class="w-20 h-20 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:user" class="w-10 h-10 text-success-600" />
            </div>
            <h3 class="font-semibold text-gray-900">Kasubag TU</h3>
            <p class="text-sm text-gray-500 mt-1">H. Abbas, S.Ag, M.M</p>
          </UiCard>

          <UiCard class="text-center">
            <div class="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:user" class="w-10 h-10 text-yellow-600" />
            </div>
            <h3 class="font-semibold text-gray-900">Kasi PA</h3>
            <p class="text-sm text-gray-500 mt-1">Drs. H. Anwar</p>
          </UiCard>

          <UiCard class="text-center">
            <div class="w-20 h-20 bg-danger-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="heroicons:user" class="w-10 h-10 text-danger-600" />
            </div>
            <h3 class="font-semibold text-gray-900">Kasi PD</h3>
            <p class="text-sm text-gray-500 mt-1">Hj. Nurhayati, S.Pd</p>
          </UiCard>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="py-16 bg-primary-600 text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div class="text-4xl font-bold mb-2">1000+</div>
            <div class="text-primary-100">Pengguna Terdaftar</div>
          </div>
          <div>
            <div class="text-4xl font-bold mb-2">50+</div>
            <div class="text-primary-100">Jenis Layanan</div>
          </div>
          <div>
            <div class="text-4xl font-bold mb-2">24/7</div>
            <div class="text-primary-100">Akses Online</div>
          </div>
          <div>
            <div class="text-4xl font-bold mb-2">98%</div>
            <div class="text-primary-100">Kepuasan Masyarakat</div>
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
</script>
