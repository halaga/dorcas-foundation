<template>
  <section class="relative min-h-screen flex items-end overflow-hidden">
    <!-- Slides -->
    <transition-group name="fade" tag="div" class="absolute inset-0 w-full h-full">
      <div
        v-for="(i, index) in [currentSlide]"
        :key="i"
        class="absolute inset-0 w-full h-full bg-cover bg-center"
        :style="{ backgroundImage: `url(${slides[i]})` }"
      >
        <!-- Dark overlay -->
        <div class="absolute inset-0 bg-black/20"></div>
      </div>
    </transition-group>

    <!-- Content -->
    <div
      class="relative z-20 max-w-3xl px-6 pb-37
             text-center md:text-right
             mx-auto md:ml-auto md:mr-12 lg:mr-24 bg-white/10 backdrop-blur-sm rounded-xl p-2 hover:bg-white/19 transition-all duration-300 transform hover:-translate-y-2"
    >
      <h1 class="text-2xl md:text-4xl font-bold mb-7 leading-snug" data-aos="fade-left">
        Dorcas <span class="text-amber-400">GoldHeart</span> Foundation
      </h1>

      <p
        class="text-xl md:text-base font-bold text-gray-100 mb-6"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        Empowering widows and vulnerable girls with dignity,<br></br> education, and
        opportunities for a brighter tomorrow.
      </p>

      <div
        class="flex flex-col sm:flex-row gap-3 justify-center md:justify-end"
        data-aos="zoom-in"
        data-aos-delay="400"
      >
        <router-link
          to="/about"
          class="bg-amber-500 text-white font-semibold py-2 px-5 rounded-full shadow-md hover:bg-amber-600 transition-all duration-300 flex items-center gap-2 text-bold"
        >
          <i class="fas fa-heart"></i> Learn More
        </router-link>
        <router-link
          to="/donate"
          class="border border-white text-white py-2 px-5 rounded-full hover:bg-white hover:text-amber-600 transition-all duration-300 flex items-center gap-2 text-bold"
        >
          <i class="fas fa-donate"></i> Donate Now
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue"

const props = defineProps({
  slides: { type: Array, required: true }
})

const currentSlide = ref(0)

onMounted(() => {
  if (props.slides.length > 1) {
    setInterval(() => {
      currentSlide.value = (currentSlide.value + 1) % props.slides.length
    }, 5000) // switch every 5s
  }
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
</style>
