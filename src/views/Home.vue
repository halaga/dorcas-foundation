<template>
  <div class="relative">
    <!-- Global Fixed Background Image -->
    <div
      class="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
      :style="{ backgroundImage: `url(${bgPattern})` }"
    ></div>

    <!-- Content Wrapper -->
    <div class="relative z-10 space-y-32">
      <!-- Hero -->
      <HeroSlider :slides="heroSlides" />

      <!-- Founder Intro -->
      <section class="py-24 md:py-32 bg-white/80 backdrop-blur-sm shadow-lg" data-aos="fade-up">
        <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <!-- Founder Image -->
          <div class="flex justify-center md:justify-start" data-aos="fade-right" data-aos-delay="100">
            <div class="relative group w-56 h-72 md:w-72 md:h-96">
              <div class="absolute -inset-2 border-4 border-gold rotate-2 rounded-lg group-hover:rotate-0 transition-transform duration-500"></div>
              <img
                src="@/assets/founder.jpg"
                alt="Founder"
                class="w-full h-full object-cover rounded-lg shadow-xl relative z-10"
              />
            </div>
          </div>

          <!-- Founder Text -->
          <div data-aos="fade-left" data-aos-delay="200">
            <h2 class="text-3xl md:text-4xl font-bold text-charcoal mb-4">
              About Dorcas GoldHeart Foundation
            </h2>
            <p class="text-gray-700 leading-relaxed mb-6 max-w-xl">
              The Dorcas GoldHeart Foundation for Societal Development was established as a 
              not-for-profit organization to address the needs of widows and vulnerable girl 
              children in Nigeria. We pursue sustainable programs that promote dignity and 
              economic resilience.
            </p>
            <router-link to="/about" class="inline-block text-gold font-semibold hover:underline">
              Read more about us →
            </router-link>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="py-24 md:py-32 bg-gray-50/80 backdrop-blur-sm shadow-lg" data-aos="fade-up" data-aos-delay="100">
        <MissionVision />
      </section>

      <!-- Focus & Impact -->
      <section class="py-24 md:py-32 bg-white/80 backdrop-blur-sm shadow-lg" data-aos="fade-up" data-aos-delay="200">
        <FocusImpact />
      </section>
    </div>
  </div>
</template>

<script setup>
import HeroSlider from "@/components/SliderHero.vue"
import MissionVision from "@/components/MissionVision.vue"
import FocusImpact from "@/components/FocusImpact.vue"
import bgPattern from "@/assets/about_bg.jpg"

const heroSlides = [
  new URL("@/assets/school_girl.jpg", import.meta.url).href,
  new URL("@/assets/hero2.jpg", import.meta.url).href,
  new URL("@/assets/hero4.jpg", import.meta.url).href,
  new URL("@/assets/hero3.jpg", import.meta.url).href,
  new URL("@/assets/hero1.jpg", import.meta.url).href,
]
</script>
