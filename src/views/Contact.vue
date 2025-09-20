<template>
  <div>
    <!-- Hero Section -->
    <Hero 
      title="Contact Us" 
      subtitle="We’d love to hear from you" 
      :bgImage="contactHero"
    />

    <!-- Contact Section -->
    <section class="relative py-20 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <!-- Background Pattern -->
      <div
        class="absolute inset-0 bg-cover bg-center opacity-10"
        :style="{ backgroundImage: `url(${bgPattern})` }"
      ></div>

      <!-- Content Wrapper -->
      <div class="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-10 items-stretch">
        
        <!-- Contact Form -->
        <div 
          class="bg-white rounded-2xl shadow-xl p-8 flex flex-col justify-center hover:shadow-2xl transition lg:col-span-2"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <h2 class="text-3xl font-bold mb-6 text-gray-800">Send Us a Message</h2>
          <form @submit.prevent="handleSubmit" class="space-y-4 flex-1">
            
            <!-- Name -->
            <div class="relative" data-aos="fade-up" data-aos-delay="200">
              <i class="fas fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input 
                v-model="form.name"
                type="text" 
                placeholder="Your Name" 
                required
                class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
              />
            </div>

            <!-- Email -->
            <div class="relative" data-aos="fade-up" data-aos-delay="300">
              <i class="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input 
                v-model="form.email"
                type="email" 
                placeholder="Your Email" 
                required
                class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
              />
            </div>

            <!-- Subject Dropdown -->
            <div class="relative" data-aos="fade-up" data-aos-delay="350">
              <i class="fas fa-tag absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <select
                v-model="form.subject"
                required
                class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
              >
                <option disabled value="">Select Subject</option>
                <option>General Inquiry</option>
                <option>Partnership</option>
                <option>Volunteer</option>
                <option>Donation</option>
                <option>Other</option>
              </select>
            </div>

            <!-- Message -->
            <div class="relative" data-aos="fade-up" data-aos-delay="400">
              <i class="fas fa-comment-dots absolute left-4 top-5 text-gray-400"></i>
              <textarea 
                v-model="form.message"
                rows="5" 
                placeholder="Your Message" 
                required
                class="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
              ></textarea>
            </div>

            <!-- Submit -->
            <button 
              type="submit" 
              :disabled="loading"
              class="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-yellow-700 transition flex items-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50"
              data-aos="zoom-in"
              data-aos-delay="500"
            >
              <i v-if="!loading" class="fas fa-paper-plane"></i>
              <svg v-else class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
              </svg>
              {{ loading ? "Sending..." : "Send Message" }}
            </button>
          </form>
        </div>

        <!-- Contact Info -->
        <div 
          class="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl shadow-xl p-8 flex flex-col justify-center space-y-6"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <h3 class="text-2xl font-bold text-gray-800 mb-4">Reach Us</h3>
          
          <div class="flex items-center gap-4" data-aos="fade-up" data-aos-delay="300">
            <div class="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center text-lg">
              <i class="fas fa-phone"></i>
            </div>
            <div>
              <p class="font-semibold text-gray-800">Call Us</p>
              <p class="text-gray-600">+234 813 966 2485</p>
            </div>
          </div>

          <div class="flex items-center gap-4" data-aos="fade-up" data-aos-delay="400">
            <div class="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center text-lg">
              <i class="fas fa-envelope"></i>
            </div>
            <div>
              <p class="font-semibold text-gray-800">Email</p>
              <p class="text-gray-600">info@dorcasfoundation.org</p>
            </div>
          </div>

          <div class="flex items-center gap-4" data-aos="fade-up" data-aos-delay="500">
            <div class="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center text-lg">
              <i class="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <p class="font-semibold text-gray-800">Location</p>
              <p class="text-gray-600">Lagos, Nigeria</p>
            </div>
          </div>

          <!-- WhatsApp Button -->
          <a 
            href="https://wa.me/2348139662485" 
            target="_blank" 
            class="inline-flex items-center justify-center bg-green-500 text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-600 transition shadow-md hover:shadow-lg"
            data-aos="zoom-in"
            data-aos-delay="600"
          >
            <i class="fab fa-whatsapp mr-2"></i> Chat on WhatsApp
          </a>
        </div>
      </div>

      <!-- Map -->
      <div class="max-w-7xl mx-auto mt-12 px-6">
        <div 
          class="rounded-2xl shadow-xl overflow-hidden h-[450px]"
          data-aos="zoom-in-up"
          data-aos-delay="300"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7398947639897!2d3.4517!3d6.4474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjYnNTAuNiJOIDPCsDI3JzA2LjEiRQ!5e0!3m2!1sen!2sng!4v1620000000000!5m2!1sen!2sng"
            class="w-full h-full"
            style="border:0;"
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>

    <!-- Toast -->
    <transition name="fade">
      <div 
        v-if="toast.show" 
        class="fixed bottom-6 right-6 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2"
      >
        <i class="fas fa-check-circle"></i>
        {{ toast.message }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import AOS from "aos"
import "aos/dist/aos.css"

import Hero from "../components/Hero.vue"
import bgPattern from "@/assets/about_bg.jpg"
import contactHero from "@/assets/contact.webp"

// form state
const form = ref({ name: "", email: "", subject: "", message: "" })
const loading = ref(false)

// toast state
const toast = ref({ show: false, message: "" })

// Replace with your own Formspree endpoint
const FORMSPREE_URL = "https://formspree.io/f/mdklqzlv"

const handleSubmit = async () => {
  if (!form.value.name || !form.value.email || !form.value.subject || !form.value.message) {
    toast.value = { show: true, message: "Please fill in all fields" }
    setTimeout(() => (toast.value.show = false), 3000)
    return
  }

  loading.value = true
  try {
    const res = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form.value)
    })

    if (res.ok) {
      toast.value = { show: true, message: "Message sent successfully ✅" }
      form.value = { name: "", email: "", subject: "", message: "" }
    } else {
      toast.value = { show: true, message: "Something went wrong ❌" }
    }
  } catch (error) {
    toast.value = { show: true, message: "Error sending message ❌" }
  } finally {
    loading.value = false
    setTimeout(() => (toast.value.show = false), 4000)
  }
}

// Init AOS
onMounted(() => {
  AOS.init({ duration: 1000, once: true })
})
</script>

<style scoped>
/* Fade animation for toast */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
