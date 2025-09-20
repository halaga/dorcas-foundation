<template>
  <div>
    <!-- Hero Section -->
    <Hero
      title="Our Gallery"
      subtitle="Stories of impact through pictures and people"
      :bgImage="heroImage"
    />

    <!-- Gallery Section -->
    <section class="py-20 bg-gradient-to-br from-gray-50 via-white to-amber-50/20 relative overflow-hidden">
      <!-- Background Pattern -->
      <div
        class="absolute inset-0 bg-cover bg-center opacity-5"
        :style="{ backgroundImage: `url(${bgPattern})` }"
      ></div>

      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <!-- Section Header -->
        <div class="text-center mb-16" data-aos="fade-up">
          <div class="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-6">
            <i class="fas fa-camera mr-2"></i>
            Our Journey in Pictures
          </div>
          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Photo
            <span class="bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full mx-auto mb-6"></div>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Witness the transformative impact of our programs through these powerful moments captured across communities we serve.
          </p>
        </div>

        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center gap-4 mb-12" data-aos="fade-up" data-aos-delay="100">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="activeCategory = category.id"
            class="px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center"
            :class="activeCategory === category.id 
              ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-lg hover:scale-105'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-600'"
          >
            <i :class="category.icon" class="mr-2"></i>
            {{ category.name }}
          </button>
        </div>

        <!-- Gallery Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-max mb-12">
          <div
            v-for="(item, index) in filteredGallery"
            :key="index"
            @click="openModal(index)"
            :class="[
              'relative overflow-hidden rounded-xl shadow-lg cursor-pointer group opacity-0 translate-y-6 animate-fade-in-up',
              getGridClass(index)
            ]"
            data-aos="zoom-in"
            :data-aos-delay="index * 70"
          >
            <img :src="item.src" :alt="item.alt" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 min-h-[250px]" />
            
            <!-- Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-6">
              <div class="flex-1 flex flex-col justify-center items-center text-center text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div class="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                  <i class="fas fa-search-plus text-2xl"></i>
                </div>
                <h3 class="text-xl font-bold mb-2">{{ item.title }}</h3>
                <p class="text-sm opacity-90 mb-2 capitalize">{{ item.category }}</p>
                <div class="text-xs opacity-75 flex items-center">
                  <i class="fas fa-map-marker-alt mr-1"></i> {{ item.location }}
                </div>
              </div>
              <div class="absolute top-4 left-4 bg-amber-500 text-white text-xs px-3 py-1 rounded-full font-medium transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500">
                <i :class="getCategoryIcon(item.category)" class="mr-1"></i>
                {{ item.category }}
              </div>
            </div>
          </div>
        </div>

        <!-- Load More -->
        <div class="text-center mb-20" v-if="hasMoreImages" data-aos="fade-up">
          <button
            @click="loadMoreImages"
            class="bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold px-8 py-4 rounded-full hover:from-amber-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center mx-auto"
          >
            <i class="fas fa-plus mr-2"></i>
            Load More Images
          </button>
        </div>

        <!-- Impact Stats -->
        <div class="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 rounded-3xl p-8 text-white" data-aos="fade-up" data-aos-delay="300">
          <div class="grid md:grid-cols-3 gap-8">
            <div class="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                <i class="fas fa-images"></i>
              </div>
              <div>
                <span class="block text-3xl font-bold">{{ totalImages }}+</span>
                <span class="block text-sm opacity-90 uppercase tracking-wide">Captured Moments</span>
              </div>
            </div>
            <div class="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                <i class="fas fa-map-marker-alt"></i>
              </div>
              <div>
                <span class="block text-3xl font-bold">15+</span>
                <span class="block text-sm opacity-90 uppercase tracking-wide">Communities</span>
              </div>
            </div>
            <div class="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
              <div class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                <i class="fas fa-calendar-alt"></i>
              </div>
              <div>
                <span class="block text-3xl font-bold">{{ new Date().getFullYear() }}</span>
                <span class="block text-sm opacity-90 uppercase tracking-wide">Since</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <transition name="fade-scale">
        <div v-if="showModal" class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-lg" @click="closeModal">
          <div class="relative max-w-5xl w-full max-h-screen overflow-hidden bg-white rounded-2xl shadow-2xl" @click.stop>
            <button @click="closeModal" class="absolute top-4 right-4 w-10 h-10 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/40 transition-all" data-aos="fade-down">
              <i class="fas fa-times"></i>
            </button>
            <div class="grid md:grid-cols-3">
              <img :src="currentImage.src" :alt="currentImage.alt" class="w-full h-64 md:h-full md:col-span-2 object-cover" data-aos="fade-right" />
              <div class="p-6 md:p-8 flex flex-col gap-4" data-aos="fade-left">
                <h3 class="text-2xl font-bold text-charcoal">{{ currentImage.title }}</h3>
                <p class="text-gray-600">{{ currentImage.description }}</p>
                <div class="pt-4 border-t border-gray-200 text-sm text-gray-500 flex flex-col gap-2">
                  <span><i class="fas fa-tag mr-1"></i> {{ currentImage.category }}</span>
                  <span><i class="fas fa-map-marker-alt mr-1"></i> {{ currentImage.location }}</span>
                </div>
              </div>
            </div>
            <button @click="prevImage" class="absolute top-1/2 -translate-y-1/2 left-4 w-12 h-12 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/40 transition">
              <i class="fas fa-chevron-left"></i>
            </button>
            <button @click="nextImage" class="absolute top-1/2 -translate-y-1/2 right-4 w-12 h-12 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/40 transition">
              <i class="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </transition>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue"
import Hero from "@/components/Hero.vue"
import heroImage from "@/assets/hero5.jpg"
import bgPattern from "@/assets/about_bg.jpg"

const activeCategory = ref("all")
const showModal = ref(false)
const currentImageIndex = ref(0)
const displayedImages = ref(8)

const categories = [
  { id: "all", name: "All Photos", icon: "fas fa-th" },
  { id: "empowerment", name: "Women Empowerment", icon: "fas fa-female" },
  { id: "education", name: "Education", icon: "fas fa-graduation-cap" },
  { id: "community", name: "Community", icon: "fas fa-home" },
  { id: "events", name: "Events", icon: "fas fa-calendar" },
  { id: "team", name: "Our Team", icon: "fas fa-users" }
]

const gallery = [
  { src: "/src/assets/gallery1.jpg", alt: "Widows empowerment training session", title: "Empowerment Training", description: "Widows learning new vocational skills", category: "empowerment", location: "Lagos" },
  { src: "/src/assets/school.jpg", alt: "Girls receiving educational support", title: "Educational Support", description: "Scholarships and educational materials", category: "education", location: "Ogun" },
  { src: "/src/assets/program2.jpg", alt: "Community project", title: "Community Project", description: "Development initiatives", category: "community", location: "Kano" },
  { src: "/src/assets/fund.jpg", alt: "Foundation event", title: "Annual Fundraiser", description: "Fundraising event with supporters", category: "events", location: "Abuja" },
  { src: "/src/assets/program2.jpg", alt: "Skills workshop", title: "Skills Workshop", description: "Women learning digital literacy", category: "empowerment", location: "Rivers" },
  { src: "/src/assets/gall.jpg", alt: "School outreach", title: "School Outreach", description: "Mentoring vulnerable girls", category: "education", location: "Kaduna" },
  { src: "/src/assets/program4.jpg", alt: "Community celebration", title: "Community Celebration", description: "Celebrating community development", category: "community", location: "Enugu" },
  { src: "/src/assets/program1.jpg", alt: "Program launch", title: "Program Launch", description: "Launch of empowerment programs", category: "events", location: "Lagos" },

  // Team images
  { src: "/src/assets/volunteer.jpg", alt: "Leadership Team", title: "Leadership Team", description: "Driving strategic vision", category: "team", location: "Head Office" },
  { src: "/src/assets/volunteer2.jpg", alt: "Program Team", title: "Program Team", description: "Implementing programs", category: "team", location: "Field" },
  { src: "/src/assets/EXCO.jpg", alt: "Volunteers", title: "Volunteers", description: "Hearts and hands serving", category: "team", location: "Nigeria" },
  { src: "/src/assets/volunteer.jpg", alt: "Field Officers", title: "Field Officers", description: "Connecting with communities", category: "team", location: "Nationwide" }
]

const filteredGallery = computed(() => {
  const all = activeCategory.value === "all"
    ? gallery
    : gallery.filter((item) => item.category === activeCategory.value)
  return all.slice(0, displayedImages.value)
})

const hasMoreImages = computed(() => {
  const total = activeCategory.value === "all"
    ? gallery.length
    : gallery.filter((item) => item.category === activeCategory.value).length
  return displayedImages.value < total
})

const totalImages = computed(() => gallery.length)
const currentImage = computed(() => filteredGallery.value[currentImageIndex.value] || gallery[0])

const openModal = (index) => {
  currentImageIndex.value = index
  showModal.value = true
  document.body.style.overflow = "hidden"
}
const closeModal = () => {
  showModal.value = false
  document.body.style.overflow = "auto"
}
const nextImage = () => { currentImageIndex.value = (currentImageIndex.value + 1) % filteredGallery.value.length }
const prevImage = () => { currentImageIndex.value = currentImageIndex.value === 0 ? filteredGallery.value.length - 1 : currentImageIndex.value - 1 }
const loadMoreImages = () => { displayedImages.value += 4 }

const getGridClass = (index) => {
  const patterns = ["md:col-span-2 md:row-span-2", "md:col-span-1 md:row-span-1", "md:col-span-1 md:row-span-1", "md:col-span-1 md:row-span-2", "md:col-span-1 md:row-span-1", "md:col-span-2 md:row-span-1", "md:col-span-1 md:row-span-1", "md:col-span-1 md:row-span-1"]
  return patterns[index % patterns.length]
}
const getCategoryIcon = (category) => ({
  empowerment: "fas fa-female",
  education: "fas fa-graduation-cap",
  community: "fas fa-home",
  events: "fas fa-calendar",
  team: "fas fa-users"
}[category] || "fas fa-image")

// Esc close
const handleEsc = (e) => { if (e.key === "Escape" && showModal.value) closeModal() }
onMounted(() => { document.addEventListener("keydown", handleEsc) })
onBeforeUnmount(() => { document.removeEventListener("keydown", handleEsc) })
</script>

<style scoped>
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in-up {
  animation: fade-in-up 0.6s ease forwards;
}
</style>
