<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-full text-sm font-bold uppercase tracking-wider mb-6"
        >
          Our Focus and Impact
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Creating Lasting Change Through
          <span
            class="bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent"
          >
            Strategic Action
          </span>
        </h2>
        <p
          class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
        >
          Dorcas GoldHeart Foundation aims to promote gender equality within sustainable development goals. 
          We focus on strategic areas that directly impact Nigerian women and girls, including education, 
          economic empowerment, healthcare, and community development.
        </p>
      </div>

      <!-- Main Layout -->
      <div class="grid lg:grid-cols-2 gap-16 items-start">
        <!-- Left: Circular Stats -->
        <div class="space-y-8">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div
              v-for="(stat, index) in circularStats"
              :key="index"
              class="text-center"
              data-aos="fade-up"
              :data-aos-delay="index * 200"
            >
              <div class="relative w-32 h-32 mx-auto mb-4">
                <svg class="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    stroke="#f3f4f6"
                    stroke-width="8"
                    fill="none"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    :stroke="stat.color"
                    stroke-width="8"
                    fill="none"
                    stroke-linecap="round"
                    :stroke-dasharray="314"
                    :stroke-dashoffset="314 - (314 * stat.percentage) / 100"
                    :class="{ 'animate-progress': visibleStats[index] }"
                    class="transition-all duration-2000 ease-out"
                  />
                </svg>
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="text-2xl font-bold text-gray-800">
                    <VueCountUp
                      v-if="visibleStats[index]"
                      :end-val="stat.value"
                      :duration="2"
                    />
                    {{ stat.suffix }}
                  </div>
                </div>
              </div>
              <p class="text-sm text-gray-600 font-medium">{{ stat.label }}</p>
            </div>
          </div>

          <!-- Additional Stats -->
          <div class="bg-white rounded-2xl p-8 shadow-lg">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">Our Growing Impact</h3>
            <div class="grid grid-cols-2 gap-6">
              <div
                v-for="(impact, idx) in additionalStats"
                :key="idx"
                class="text-center p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl border border-amber-100"
                data-aos="fade-up"
                :data-aos-delay="300 + idx * 100"
              >
                <div class="text-3xl font-bold text-amber-600 mb-2">
                  <VueCountUp
                    v-if="visibleStats[3 + idx]"
                    :end-val="impact.value"
                    :duration="2"
                  />+
                </div>
                <p class="text-sm text-gray-700 font-medium">{{ impact.label }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Focus Areas -->
        <div>
          <h3 class="text-2xl font-bold text-gray-800 mb-8">Strategic Focus Areas</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              v-for="(area, index) in focusAreas"
              :key="index"
              class="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 hover:shadow-xl group"
              :style="{ backgroundColor: area.color }"
              data-aos="fade-left"
              :data-aos-delay="index * 150"
            >
              <div class="flex items-center gap-4 p-6 h-24">
                <div class="w-12 h-12 rounded-lg overflow-hidden bg-white/20 p-1">
                  <img
                    :src="area.image"
                    :alt="area.title"
                    class="w-full h-full object-cover rounded"
                  />
                </div>
                <div class="flex-1">
                  <h4 class="text-white font-bold text-lg leading-tight">
                    {{ area.title }}
                  </h4>
                </div>
              </div>
              <!-- Hover Description -->
              <div
                class="absolute inset-0 bg-black/80 p-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <p class="text-white/90 text-sm leading-relaxed">
                  {{ area.description }}
                </p>
              </div>
            </div>
          </div>

          <!-- CTA -->
          <div class="mt-8 text-center">
            <router-link
              to="/programs"
              class="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-bold px-8 py-4 rounded-full hover:from-amber-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Explore Our Programs</span>
              <i class="fas fa-arrow-right"></i>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue"
import VueCountUp from "vue-countup-v3"

const circularStats = [
  { value: 500, suffix: "k", label: "Women and girls impacted", percentage: 85, color: "#D4AF37" },
  { value: 25, suffix: "", label: "States of Nigeria covered", percentage: 70, color: "#EF4444" },
  { value: 200, suffix: "k", label: "Beneficiaries and volunteers", percentage: 90, color: "#10B981" }
]

const additionalStats = [
  { value: 500, label: "Widows Empowered" },
  { value: 200, label: "Girls Sponsored" },
  { value: 15, label: "Communities Reached" },
  { value: 50, label: "Programs Delivered" }
]

const focusAreas = [
  { title: "Quality Education", description: "Providing scholarships, mentorship, and educational support to ensure vulnerable girls stay in school and reach their full potential.", image: new URL("../assets/program2.jpg", import.meta.url).href, color: "#E91E63" },
  { title: "Economic Empowerment", description: "Offering vocational training, micro-grants, and business mentorship to help women build sustainable livelihoods.", image: new URL("../assets/program1.jpg", import.meta.url).href, color: "#9C27B0" },
  { title: "Poverty Eradication", description: "Implementing comprehensive support systems that address the root causes of poverty in marginalized communities.", image: new URL("../assets/gallery1.jpg", import.meta.url).href, color: "#E91E63" },
  { title: "Women in Technology", description: "Bridging the digital divide by providing technology access and digital literacy training for women and girls.", image: new URL("../assets/gallery4.jpg", import.meta.url).href, color: "#673AB7" },
  { title: "Action Against Abuse", description: "Creating safe spaces and support systems for women and girls affected by gender-based violence and abuse.", image: new URL("../assets/gallery3.jpg", import.meta.url).href, color: "#E91E63" },
  { title: "Health and Well-being", description: "Improving access to healthcare services and promoting wellness programs in underserved communities.", image: new URL("../assets/gallery2.jpg", import.meta.url).href, color: "#9C27B0" },
  { title: "Access to Justice", description: "Advocating for women's rights and providing legal support to ensure equal access to justice and protection.", image: new URL("../assets/program3.jpg", import.meta.url).href, color: "#E91E63" },
  { title: "Climate and Environment", description: "Promoting environmental sustainability and empowering women to lead climate action initiatives in their communities.", image: new URL("../assets/aud1.jpg", import.meta.url).href, color: "#673AB7" }
]

const visibleStats = ref(Array(10).fill(false))

onMounted(() => {
  setTimeout(() => {
    visibleStats.value = Array(10).fill(true)
  }, 500)
})
</script>

<style scoped>
.animate-progress {
  animation: drawCircle 2s ease-out forwards;
}
@keyframes drawCircle {
  from { stroke-dashoffset: 314; }
  to { stroke-dashoffset: var(--target-offset); }
}
</style>
