<template>
  <section class="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-white">
    <h1 class="text-5xl font-bold text-oasis-blue mb-4">404</h1>
    <h2 class="text-2xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
    <p class="text-gray-600 mb-6">
      Sorry, the page you're looking for doesn't exist or has been moved.
    </p>
    <RouterLink
      to="/"
      class="bg-oasis-blue text-white px-6 py-3 rounded font-medium hover:bg-spring-deep transition"
    >
      Return Home
    </RouterLink>
  </section>
</template>

<script setup>
// No script needed
</script>
