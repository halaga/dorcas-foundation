<template>
  <footer class="relative bg-gray-900 text-gray-300 pt-16 overflow-hidden">
    <!-- Full Background Image -->
    <div class="absolute inset-0 z-0">
      <img
        src="@/assets/empowerment.webp"
        alt="Empowerment Background"
        class="w-full h-full object-cover opacity-20"
      />
      <!-- Dark overlay for readability -->
      <div class="absolute inset-0 bg-black/50"></div>
    </div>

    <!-- Content -->
    <div class="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 relative z-10">
      <!-- About -->
      <div data-aos="fade-up">
        <RouterLink to="/" class="flex items-center space-x-3 mb-4">
          <img :src="logo" alt="Dorcas Goldheart Logo" class="h-16 w-25 rounded-full shadow-lg" />
          <h3 class="text-xl font-bold text-white">Dorcas Foundation</h3>
        </RouterLink>
        <p class="text-gray-300 max-w-sm leading-relaxed">
          Empowering women, uplifting generations through education, empowerment, and community impact.
        </p>
      </div>

      <!-- Quick Links -->
      <div data-aos="fade-up" data-aos-delay="150">
        <h3 class="text-xl font-bold text-white mb-4">Quick Links</h3>
        <ul class="space-y-2">
          <li><RouterLink to="/" class="hover:text-amber-400">Home</RouterLink></li>
          <li><RouterLink to="/about" class="hover:text-amber-400">About</RouterLink></li>
          <li><RouterLink to="/programs" class="hover:text-amber-400">Programs</RouterLink></li>
          <li><RouterLink to="/gallery" class="hover:text-amber-400">Gallery</RouterLink></li>
          <li><RouterLink to="/contact" class="hover:text-amber-400">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- Socials -->
      <div data-aos="fade-up" data-aos-delay="300">
        <h3 class="text-xl font-bold text-white mb-4">Connect</h3>
        <div class="flex gap-4">
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-600 text-white transition">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-600 text-white transition">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-600 text-white transition">
            <i class="fab fa-linkedin-in"></i>
          </a>
          <a href="#" class="w-10 h-10 flex items-center justify-center rounded-full bg-amber-500 hover:bg-amber-600 text-white transition">
            <i class="fab fa-x-twitter"></i>
          </a>
        </div>
      </div>
    </div>

    <!-- Bottom -->
    <div class="text-center mt-10 text-gray-300 text-sm relative z-10 pb-6">
      © {{ new Date().getFullYear() }} Dorcas Goldheart Foundation. All rights reserved.  
      Crafted by <span class="text-amber-400 font-medium">xplicit_crafted</span>.
    </div>
  </footer>
</template>

<script setup>
import { onMounted } from "vue"
import AOS from "aos"
import "aos/dist/aos.css"

import logo from "@/assets/logo.jpg"

onMounted(() => {
  AOS.init({ duration: 1000, once: true })
})
</script>
