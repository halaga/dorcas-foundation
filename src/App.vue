<template>
  <div class="flex flex-col min-h-screen">
    <Navbar />

    <!-- Page content with proper router-view -->
    <main class="flex-1">
      <router-view v-slot="{ Component, route }">
        <transition
          :name="route.meta.transition || 'fade'"
          mode="out-in"
          :duration="{ enter: 500, leave: 300 }"
        >
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>

    <!-- WhatsApp Float Button -->
    <div class="fixed bottom-5 right-5 z-50">
      <a
        href="https://wa.me/2348139662485"
        class="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 animate-pulse-green"
        target="_blank"
        rel="noopener"
        title="Contact us on WhatsApp"
      >
        <i class="fab fa-whatsapp text-2xl"></i>
      </a>
    </div>

    <!-- CTA and Footer -->
    <CTA :actions="ctaActions" />

<!-- Scroll to top button -->
    <ScrollToTop />

    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from "vue"
import Navbar from "@/components/Navbar.vue"
import CTA from "@/components/CTA.vue"
import Footer from "@/components/Footer.vue"
import ScrollToTop from "./components/ScrollToTop.vue"

const ctaActions = [
  {
    icon: "fas fa-heart",
    title: "Donate",
    description: "Support widows and girls",
    button: "Donate Now",
    link: "/donate"
  },
  {
    icon: "fas fa-hands-helping",
    title: "Volunteer",
    description: "Join us to make impact",
    button: "Join Us",
    link: "/contact"
  },
  {
    icon: "fas fa-handshake",
    title: "Partner",
    description: "Work with us to expand opportunities",
    button: "Partner With Us",
    link: "/contact"
  }
]

onMounted(() => {
  if (window.AOS) {
    window.AOS.refresh()
  }
})
</script>

<style>
/* Page transition animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.5s ease;
}
.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

/* WhatsApp button pulse animation */
@keyframes pulse-green {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
  }
}
.animate-pulse-green {
  animation: pulse-green 2s infinite;
}

/* Global styles */
* {
  scroll-behavior: smooth;
}
</style>
