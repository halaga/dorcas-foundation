<template> 
  <section
    class="relative py-20 bg-cover bg-center"
    :style="{ backgroundImage: `url(${resolvedBgImage})` }"
    data-aos="fade-up"
  >
    <!-- Overlay -->
    <div 
      class="absolute inset-0 bg-black/60" 
      data-aos="fade-in" 
      data-aos-delay="200"
    ></div>

    <!-- Content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6">
      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="(action, index) in actions"
          :key="index"
          class="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 text-white"
          :data-aos="'fade-up'"
          :data-aos-delay="index * 150"
        >
          <div
            class="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
            data-aos="zoom-in"
            :data-aos-delay="index * 200"
          >
            <i :class="action.icon"></i>
          </div>
          <h3 class="text-xl font-bold mb-2">{{ action.title }}</h3>
          <p class="opacity-90 mb-4 leading-relaxed">{{ action.description }}</p>
          <router-link
            :to="action.link"
            class="bg-white text-amber-600 font-semibold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 inline-flex items-center"
            data-aos="zoom-in"
            :data-aos-delay="index * 250"
          >
            {{ action.button }}
            <i class="fas fa-arrow-right ml-2"></i>
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from "vue"
import AOS from "aos"
import "aos/dist/aos.css"

const props = defineProps({
  actions: { type: Array, required: true },
  bgImage: { type: String, default: () => new URL("@/assets/CTA.jpg", import.meta.url).href }
})

// Ensure the bg image works with vite build
const resolvedBgImage = computed(() =>
  props.bgImage.startsWith("http")
    ? props.bgImage
    : new URL(props.bgImage, import.meta.url).href
)

onMounted(() => {
  AOS.init({ duration: 1000, once: true })
})
</script>
