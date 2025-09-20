<template>
  <section class="py-20 md:py-28 bg-gray-50">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid lg:grid-cols-2 gap-10">
        <!-- Mission Card -->
        <div 
          class="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col lg:flex-row"
          data-aos="fade-right"
        >
          <div class="flex-1 flex flex-col justify-center p-8">
            <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">
              Our Mission
            </h3>
            <p class="text-gray-600 leading-relaxed text-base">
              Our core mission is to reduce the gender gaps and achieve gender 
              equality within the sustainable development goals. To ensure women 
              are empowered across spheres of society with equitable access to 
              education, economic opportunities, healthcare, and community leadership.
            </p>
          </div>
          <div class="flex-1">
            <img 
              :src="missionImg" 
              alt="Our Mission - Women Empowerment" 
              class="w-full h-64 lg:h-full object-cover"
            />
          </div>
        </div>

        <!-- Vision Card -->
        <div 
          class="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col lg:flex-row"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <div class="flex-1 order-last lg:order-first">
            <img 
              :src="visionImg" 
              alt="Our Vision - Empowered Communities" 
              class="w-full h-64 lg:h-full object-cover"
            />
          </div>
          <div class="flex-1 flex flex-col justify-center p-8">
            <h3 class="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4">
              Our Vision
            </h3>
            <p class="text-gray-600 leading-relaxed text-base">
              We envision communities where women are empowered and equal 
              partners. Where every woman can use her voice, make her own 
              decisions, and engage in economic opportunities. Where women live 
              in safe, sustainable environments and possess the tools to provide 
              better life for themselves and communities.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const missionImg = new URL("../assets/mission.jpg", import.meta.url).href
const visionImg = new URL("../assets/vision.jpg", import.meta.url).href
</script>
