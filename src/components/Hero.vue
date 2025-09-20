<template>
  <section
    ref="heroSection"
    class="relative h-80 md:h-150 flex items-center justify-center text-white overflow-hidden"
  >
    <!-- Background Image with Parallax -->
    <img
      :src="bgImage"
      alt="Page Background"
      class="absolute inset-0 w-full h-full object-cover brightness-[1.0] saturate-[1.2] transition-transform duration-300"
      :style="{ transform: `translateY(${parallaxOffset}px)` }"
    />

    <!-- Overlay -->
    <div
      class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-0"
    ></div>

    <!-- Title & Subtitle -->
    <div class="relative z-10 text-center px-6">
      <h1
        class="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight drop-shadow-md"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        {{ title }}
      </h1>
      <p
        v-if="subtitle"
        class="mt-3 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {{ subtitle }}
      </p>
      <div
        class="mt-3 h-1 w-16 bg-amber-400 rounded-full mx-auto"
        data-aos="zoom-in"
        data-aos-delay="500"
      ></div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue"

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  bgImage: { type: String, required: true }
})

// ✅ Parallax effect state
const parallaxOffset = ref(0)
const heroSection = ref(null)

const handleScroll = () => {
  if (heroSection.value) {
    const rect = heroSection.value.getBoundingClientRect()
    const scrollPos = window.scrollY
    // Adjust the divisor (6) for stronger/weaker parallax
    parallaxOffset.value = (scrollPos - rect.top) / 6
  }
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll)
})
</script>
