<template>
  <div>
    <!-- Hero Section -->
    <Hero 
      title="About Our Foundation" 
      subtitle="Empowering Women, Uplifting Generations"
      :bgImage="aboutHero"
    />

    <!-- About Section -->
    <section class="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <!-- Background image -->
      <div
        class="absolute inset-0 bg-cover bg-center opacity-10"
        :style="{ backgroundImage: `url(${bgPattern})` }"
      ></div>

      <!-- Content wrapper -->
      <div class="relative max-w-7xl mx-auto px-6">
        <!-- Mission & Vision -->
        <div class="grid lg:grid-cols-2 gap-8 mb-16">
          <!-- Mission -->
          <div 
            class="p-8 rounded-2xl shadow-lg bg-gradient-to-br from-yellow-600 to-yellow-500 text-white transform transition hover:-translate-y-2 hover:scale-105"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl mb-6">
              <i class="fas fa-bullseye"></i>
            </div>
            <h3 class="text-2xl font-bold mb-4">Our Mission</h3>
            <p class="text-lg leading-relaxed">
              To empower women, particularly widows and vulnerable girl children,
              through social, economic, and educational interventions that
              promote dignity, resilience, and sustainable livelihoods.
            </p>
          </div>

          <!-- Vision -->
          <div 
            class="p-8 rounded-2xl shadow-lg border-2 border-yellow-200 bg-gradient-to-br from-gray-50 to-white transform transition hover:-translate-y-2 hover:scale-105 hover:border-yellow-400"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <div class="w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-2xl mb-6">
              <i class="fas fa-eye"></i>
            </div>
            <h3 class="text-2xl font-bold mb-4 text-gray-800">Our Vision</h3>
            <p class="text-lg leading-relaxed text-gray-700">
              A society where every woman and girl thrives with equal opportunities,
              empowerment, and support to live a fulfilled life, breaking cycles
              of poverty and creating generational change.
            </p>
          </div>
        </div>

        <!-- Image + Content -->
        <div class="grid lg:grid-cols-2 gap-16 items-center mb-16 relative">
          <!-- Image -->
          <div 
            class="relative group"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <div class="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                :src="ceoImage" 
                alt="About Dorcas Foundation"
                class="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div class="absolute inset-0 bg-gradient-to-tr from-yellow-500/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </div>

            <!-- Floating stats -->
            <div class="absolute -bottom-6 -right-6 flex gap-4" data-aos="fade-up" data-aos-delay="300">
              <div class="bg-white rounded-lg p-4 shadow-lg border-l-4 border-yellow-500 min-w-20 text-center">
                <span class="block text-lg font-bold text-yellow-600">2025</span>
                <span class="block text-sm text-gray-600">Established</span>
              </div>
              <div class="bg-white rounded-lg p-4 shadow-lg border-l-4 border-yellow-500 min-w-20 text-center">
                <span class="block text-lg font-bold text-yellow-600">CAC</span>
                <span class="block text-sm text-gray-600">Registered</span>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="space-y-6" data-aos="fade-left" data-aos-delay="250">
            <div class="inline-flex items-center px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">
              <i class="fas fa-heart mr-2"></i> About the Foundation
            </div>
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
              Building a Legacy of 
              <span class="bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent"> Empowerment </span>
            </h2>
            <p class="text-gray-700 text-lg leading-relaxed">
              The Dorcas Goldheart Foundation for Societal Development is a
              <strong>not-for-profit and non-political organization</strong> dedicated to addressing
              the critical needs of widows and vulnerable girl children across Nigeria.
            </p>
            <p class="text-gray-700 text-lg leading-relaxed">
              <strong>Officially registered with the Corporate Affairs Commission (CAC)</strong>
              in April 2025, we operate with transparency and accountability,
              implementing sustainable programs that create measurable, lasting change
              in communities.
            </p>
            <div data-aos="zoom-in" data-aos-delay="350">
              <router-link to="/programs"
                class="inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold rounded-full hover:from-yellow-600 hover:to-yellow-700 transform hover:-translate-y-1 hover:shadow-xl transition">
                Learn About Our Programs
                <i class="fas fa-arrow-right ml-2"></i>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Core Values -->
        <div 
          class="mt-20 p-8 bg-gradient-to-br from-yellow-50 to-white rounded-3xl relative"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative inline-block">
              Our Core Values
              <span class="absolute bottom-0 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full"></span>
            </h2>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
              The fundamental principles that guide every action we take
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <div v-for="(value, index) in values" :key="value.name"
              class="bg-white p-6 rounded-xl text-center shadow-md border border-gray-100 hover:border-yellow-200 hover:shadow-xl transform transition hover:-translate-y-2"
              :data-aos="'fade-up'"
              :data-aos-delay="200 + index * 100"
            >
              <div class="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">
                <i :class="value.icon"></i>
              </div>
              <h3 class="text-lg font-semibold text-gray-800 mb-3">{{ value.name }}</h3>
              <p class="text-sm text-gray-600 leading-relaxed">{{ value.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from "vue"
import AOS from "aos"
import "aos/dist/aos.css"

import Hero from '../components/Hero.vue'

// ✅ Import images directly (Vite-friendly)
import bgPattern from "@/assets/about_bg.jpg"
import aboutHero from '../assets/about-hero.jpg'
import ceoImage from '../assets/ceo_meet.jpg'

const values = [
  { name: "Compassion", icon: "fas fa-heart", description: "We approach every interaction with care and empathy." },
  { name: "Integrity", icon: "fas fa-shield-alt", description: "Transparency, honesty, and accountability." },
  { name: "Inclusivity", icon: "fas fa-users", description: "Equal opportunities for women and girls of all backgrounds." },
  { name: "Empowerment", icon: "fas fa-fist-raised", description: "Building skills, confidence, and independence." },
  { name: "Accountability", icon: "fas fa-balance-scale", description: "Rigorous standards for impact and stewardship." }
]

// Init AOS
onMounted(() => {
  AOS.init({ duration: 1000, once: true })
})
</script>
