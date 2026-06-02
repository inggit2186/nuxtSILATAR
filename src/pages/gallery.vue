<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
      <div class="container mx-auto px-4">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6 animate-fade-in">
            Galeri Kegiatan
          </h1>
          <p class="text-xl text-primary-100 animate-fade-in" style="animation-delay: 0.1s">
            Dokumentasi kegiatan di lingkungan Kemenag Tanah Datar
          </p>
        </div>
      </div>
    </section>

    <!-- Filter -->
    <section class="py-8 bg-white border-b sticky top-16 z-30">
      <div class="container mx-auto px-4">
        <div class="flex flex-wrap gap-3 justify-center">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="activeCategory = cat"
            class="px-4 py-2 rounded-full text-sm font-medium transition-colors"
            :class="activeCategory === cat
              ? 'bg-primary-500 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="py-12">
      <div class="container mx-auto px-4">
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="item in filteredGallery"
            :key="item.id"
            class="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
            @click="openLightbox(item)"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p class="text-xs text-primary-300 mb-1">{{ item.category }}</p>
                <h3 class="font-semibold">{{ item.title }}</h3>
                <p class="text-sm text-gray-300 mt-1">{{ item.date }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div v-if="filteredGallery.length === 0" class="text-center py-16">
          <Icon name="heroicons:photo" class="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p class="text-gray-500">Tidak ada foto dalam kategori ini</p>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="lightboxOpen"
          class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          @click.self="closeLightbox"
        >
          <button
            @click="closeLightbox"
            class="absolute top-4 right-4 text-white hover:text-gray-300 p-2"
          >
            <Icon name="heroicons:x-mark" class="w-8 h-8" />
          </button>

          <button
            @click="prevImage"
            class="absolute left-4 text-white hover:text-gray-300 p-2"
          >
            <Icon name="heroicons:chevron-left" class="w-10 h-10" />
          </button>

          <div class="max-w-5xl max-h-[90vh]">
            <img
              :src="currentImage?.image"
              :alt="currentImage?.title"
              class="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div class="text-center mt-4 text-white">
              <h3 class="text-xl font-semibold">{{ currentImage?.title }}</h3>
              <p class="text-gray-300 mt-1">{{ currentImage?.date }}</p>
            </div>
          </div>

          <button
            @click="nextImage"
            class="absolute right-4 text-white hover:text-gray-300 p-2"
          >
            <Icon name="heroicons:chevron-right" class="w-10 h-10" />
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
interface GalleryItem {
  id: number
  title: string
  category: string
  date: string
  image: string
}

const activeCategory = ref('Semua')
const categories = ['Semua', 'Pelatihan', 'Sertifikasi', 'Kegiatan', 'Peresmian', 'Workshop']

const gallery = ref<GalleryItem[]>([
  {
    id: 1,
    title: 'Pelatihan Digitalisasi Madrasah',
    category: 'Pelatihan',
    date: '15 Januari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/pelatihan-1.jpg',
  },
  {
    id: 2,
    title: 'Sertifikasi Guru Honorer',
    category: 'Sertifikasi',
    date: '20 Januari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/sertifikasi-1.jpg',
  },
  {
    id: 3,
    title: 'Rapat Koordinasi Tahun 2024',
    category: 'Kegiatan',
    date: '25 Januari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/kegiatan-1.jpg',
  },
  {
    id: 4,
    title: 'Peresmian Gedung MAN 3 Tanah Datar',
    category: 'Peresmian',
    date: '1 Februari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/peresmian-1.jpg',
  },
  {
    id: 5,
    title: 'Workshop Kurikulum Merdeka',
    category: 'Workshop',
    date: '5 Februari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/workshop-1.jpg',
  },
  {
    id: 6,
    title: 'Pelatihan Teknologi Informasi',
    category: 'Pelatihan',
    date: '10 Februari 2024',
    image: 'https://kemenagtanahdatar.cloud/v2/assets/img/galeri/pelatihan-2.jpg',
  },
])

const lightboxOpen = ref(false)
const currentIndex = ref(0)

const filteredGallery = computed(() => {
  if (activeCategory.value === 'Semua') return gallery.value
  return gallery.value.filter((item) => item.category === activeCategory.value)
})

const currentImage = computed(() => filteredGallery.value[currentIndex.value])

const openLightbox = (item: GalleryItem) => {
  currentIndex.value = filteredGallery.value.findIndex((g) => g.id === item.id)
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  document.body.style.overflow = ''
}

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % filteredGallery.value.length
}

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + filteredGallery.value.length) % filteredGallery.value.length
}

// Keyboard navigation
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})

const handleKeydown = (e: KeyboardEvent) => {
  if (!lightboxOpen.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowRight') nextImage()
  if (e.key === 'ArrowLeft') prevImage()
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>