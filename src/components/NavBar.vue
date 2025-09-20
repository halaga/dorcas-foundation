<template>
  <header
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-all duration-300',
      scrolled ? 'bg-white/90 shadow backdrop-blur-md' : 'bg-yellow-900 opacity-80'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
      <!-- Left: Logo -->
      <router-link to="/" class="flex items-center gap-2">
        <img src="@/assets/logo.jpg" alt="logo" class="h-15 w-25 object-cover rounded-full" />
        <span class="font-extrabold text-lg text-gray-800">Dorcas GoldHeart</span>
      </router-link>

      <!-- Center: Nav Links -->
      <ul class="hidden md:flex gap-8 font-bold tracking-wide">
        <li v-for="l in links" :key="l.name" class="relative group">
          <router-link
            :to="l.path"
            class="hover:text-amber-600 transition"
            active-class="text-amber-600 font-semibold"
          >
            {{ l.name }}
          </router-link>

          <!-- Dropdown -->
          <ul
            v-if="l.children"
            class="absolute left-0 top-full bg-white shadow-lg rounded-md py-2 mt-2 hidden group-hover:block w-48"
          >
            <li v-for="c in l.children" :key="c.name">
              <router-link
                :to="c.path"
                class="block px-4 py-2 hover:bg-amber-50 hover:text-amber-600"
              >
                {{ c.name }}
              </router-link>
            </li>
          </ul>
        </li>
      </ul>

      <!-- Right: Actions -->
      <div class="flex items-center gap-4">
        <!-- Phone icon -->
        <a
          href="tel:08139662485"
          class="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 text-amber-600 hover:bg-amber-200 transition"
        >
          <i class="fas fa-phone-alt"></i>
        </a>

        <!-- Search>
        <button
          class="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
        >
          <i class="fas fa-search"></i>
        </button-->

        <!-- Donate button -->
        <router-link
          to="/donate"
          class="bg-amber-600 text-white font-bold  px-5 py-2 rounded-full shadow hover:bg-amber-700 transition"
        >
          Donate
        </router-link>

        <!-- Mobile Hamburger -->
        <button @click="isOpen = !isOpen" class="md:hidden">
          <i v-if="!isOpen" class="fas fa-bars text-2xl text-gray-700"></i>
          <i v-else class="fas fa-times text-2xl text-gray-700"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isOpen" class="md:hidden bg-white shadow-lg">
      <ul class="flex flex-col px-4 py-4 space-y-3">
        <li v-for="l in links" :key="l.name">
          <router-link
            :to="l.path"
            @click="isOpen=false"
            class="block py-2 text-gray-700 hover:text-amber-600"
          >
            {{ l.name }}
          </router-link>

          <!-- Mobile dropdown -->
          <div v-if="l.children" class="ml-4 flex flex-col space-y-2">
            <router-link
              v-for="c in l.children"
              :key="c.name"
              :to="c.path"
              @click="isOpen=false"
              class="block text-sm text-gray-600 hover:text-amber-600"
            >
              {{ c.name }}
            </router-link>
          </div>
        </li>

        <li>
          <router-link
            to="/donate"
            class="block text-center bg-amber-600 text-white py-2 rounded-md"
            @click="isOpen=false"
          >
            Donate
          </router-link>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue"

const isOpen = ref(false)
const scrolled = ref(false)

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener("scroll", handleScroll)
})
onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll)
})

const links = [
  { name: "About", path: "/about" },
  { name: "Programs", path: "/programs" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
]
</script>
