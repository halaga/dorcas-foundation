<template>
  <button
    v-show="visible"
    @click="scrollToTop"
    class="fixed bottom-20 right-6 p-3 rounded-full bg bg-amber-500 text-3xl shadow-lg hover:bg-amber-600 transition z-50"
  >
    ↑
  </button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)

const toggleVisible = () => {
  visible.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', toggleVisible))
onUnmounted(() => window.removeEventListener('scroll', toggleVisible))
</script>
