<template>
  <footer class="bg-gray-900 text-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Logo & Description -->
        <div class="md:col-span-2">
          <div class="flex items-center gap-3 mb-4">
            <img
              src="https://kemenagtanahdatar.cloud/v2/assets/img/logo.png"
              alt="SI-LATAR"
              class="h-12 w-auto brightness-0 invert"
            />
            <div>
              <span class="font-bold text-xl">SI-LATAR</span>
              <p class="text-xs text-gray-400">Kemenag Tanah Datar</p>
            </div>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed mb-4">
            Sistem Layanan Terpadu Kementerian Agama Kabupaten Tanah Datar.
            Melayani dengan cepat, tepat, dan transparan.
          </p>
          <div class="flex gap-4">
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Icon name="mdi:facebook" class="w-5 h-5" />
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Icon name="mdi:twitter" class="w-5 h-5" />
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Icon name="mdi:instagram" class="w-5 h-5" />
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Icon name="mdi:youtube" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-semibold mb-4">Tautan Cepat</h3>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-gray-400 hover:text-white text-sm transition-colors">
                Beranda
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/about" class="text-gray-400 hover:text-white text-sm transition-colors">
                Tentang Kami
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/layanan" class="text-gray-400 hover:text-white text-sm transition-colors">
                Layanan
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/contact" class="text-gray-400 hover:text-white text-sm transition-colors">
                Kontak
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="font-semibold mb-4">Kontak</h3>
          <ul class="space-y-3 text-sm text-gray-400">
            <li class="flex items-start gap-2">
              <Icon name="heroicons:map-pin" class="w-5 h-5 mt-0.5 flex-shrink-0" />
              <span>Jalan Soekarno Hatta No. 1, Batusangkar, Tanah Datar</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon name="heroicons:phone" class="w-5 h-5 flex-shrink-0" />
              <span>(0752) 12345</span>
            </li>
            <li class="flex items-center gap-2">
              <Icon name="heroicons:envelope" class="w-5 h-5 flex-shrink-0" />
              <span>info@kemenagtanahdatar.go.id</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm text-gray-500">
          &copy; {{ currentYear }} SI-LATAR. Hak Cipta Dilindungi.
        </p>
        <div class="flex gap-6 text-sm">
          <NuxtLink to="/privacy-policy" class="text-gray-500 hover:text-white transition-colors">
            Kebijakan Privasi
          </NuxtLink>
          <NuxtLink to="/terms" class="text-gray-500 hover:text-white transition-colors">
            Syarat & Ketentuan
          </NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>