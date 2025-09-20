<template>
  <div>
    <!-- Hero Section -->
    <Hero
      title="Our Programs"
      subtitle="Driving impact through initiatives"
      :bgImage="heroImage"
    />

    <!-- Programs Section -->
    <section class="py-20 relative bg-gray-50">
      <!-- Background image -->
      <div
        class="absolute inset-0 bg-cover bg-center opacity-10"
        :style="{ backgroundImage: `url(${bgPattern})` }"
      ></div>

      <div class="relative max-w-7xl mx-auto px-8">
        <!-- Section Header -->
        <div class="text-center mb-20" data-aos="fade-up">
          <div
            class="inline-flex items-center px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium mb-6"
          >
            <i class="fas fa-hands-helping mr-2"></i>
            Our Impact Programs
          </div>

          <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Empowering Through
            <span
              class="bg-gradient-to-r from-amber-500 to-yellow-600 bg-clip-text text-transparent block md:inline"
            >
              Action
            </span>
          </h2>

          <div
            class="w-24 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full mx-auto mb-6"
          ></div>

          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our comprehensive programs address the unique challenges faced by
            women and girls, creating sustainable pathways to empowerment and
            independence.
          </p>
        </div>

        <!-- Programs Grid -->
        <div class="grid lg:grid-cols-3 gap-10 mb-20">
          <div
            v-for="(program, index) in programs"
            :key="program.title"
            class="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-2xl"
            :class="index === 1 ? 'lg:-translate-y-4' : ''"
            data-aos="fade-up"
            :data-aos-delay="index * 150"
          >
            <!-- Image -->
            <div class="relative overflow-hidden group">
              <img
                :src="program.image"
                :alt="program.title"
                class="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center"
              >
                <div
                  class="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500"
                >
                  <i :class="program.icon" class="text-3xl text-white"></i>
                </div>
              </div>
              <!-- Badge -->
              <div
                class="absolute top-4 left-4 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              >
                <span
                  class="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  {{ program.category }}
                </span>
              </div>
            </div>

            <!-- Content -->
            <div class="p-8 space-y-6">
              <div class="space-y-3">
                <h3
                  class="text-2xl font-bold text-gray-800 group-hover:text-amber-600 transition-colors duration-300"
                >
                  {{ program.title }}
                </h3>
                <div
                  class="w-12 h-1 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                ></div>
              </div>

              <p class="text-gray-600 leading-relaxed">
                {{ program.description }}
              </p>

              <!-- Features -->
              <div class="space-y-3">
                <div
                  v-for="feature in program.features"
                  :key="feature"
                  class="flex items-start transform translate-x-2 group-hover:translate-x-0 transition-transform duration-300"
                >
                  <i class="fas fa-check-circle text-amber-500 mr-3 text-sm"></i>
                  <span class="text-sm text-gray-600 leading-relaxed">
                    {{ feature }}
                  </span>
                </div>
              </div>

              <!-- CTA (Fixed Learn More) -->
              <router-link
                to="/contact"
                class="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-amber-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
              >
                <span>Get Involved</span>
                <i class="fas fa-arrow-right ml-2"></i>
              </router-link>
            </div>
          </div>
        </div>

        <!-- Impact Stats -->
        <div
          class="grid md:grid-cols-3 gap-8 mb-20"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div
            v-for="stat in impactStats"
            :key="stat.label"
            class="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-8 text-center shadow border border-amber-100"
          >
            <i :class="stat.icon" class="text-3xl text-amber-600 mb-3"></i>
            <div class="text-4xl font-bold text-amber-600">
              <CountUp :end-val="stat.value" :duration="2" />+
            </div>
            <p class="text-gray-600 font-medium mt-2 uppercase tracking-wide">
              {{ stat.label }}
            </p>
          </div>
        </div>

        <!-- CTA Section (Merged with Global Style)
        <div
          class="relative overflow-hidden rounded-3xl p-12 text-center text-white"
          :style="{ backgroundImage: `url(${ctaImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <div class="absolute inset-0 bg-black/50"></div>
          <div class="relative z-10 max-w-4xl mx-auto">
            <h3 class="text-3xl md:text-4xl font-bold mb-4">
              Ready to Make a Difference?
            </h3>
            <p
              class="text-lg md:text-xl opacity-95 mb-10 leading-relaxed"
            >
              Join us in creating lasting change through our comprehensive
              programs. Whether through donations, volunteering, or partnerships,
              your support transforms lives.
            </p>

            <div class="grid sm:grid-cols-2 gap-6">
              <router-link
                to="/donate"
                class="bg-white text-amber-600 font-semibold py-5 px-8 rounded-2xl hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <i class="fas fa-heart mr-2"></i> Donate Now
              </router-link>
              
              <router-link
                to="/contact"
                class="bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold py-5 px-8 rounded-2xl hover:from-amber-600 hover:to-yellow-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
              >
                <i class="fas fa-hands-helping mr-2"></i> Get Involved
              </router-link>
            </div>
          </div>
        </div-->
      </div>
    </section>
  </div>
</template>

<script setup>
import Hero from "@/components/Hero.vue"
import CountUp from "vue-countup-v3"

// Hero & Background Images
import heroImage from "@/assets/programs-hero.webp"
import bgPattern from "@/assets/about_bg.jpg"
import ctaImage from "@/assets/CTA.jpg"

// Programs Data
const programs = [
  {
    title: "Widows Empowerment Program",
    description:
      "Comprehensive support system providing vocational training, micro-grants, and psychosocial support to help widows rebuild their lives with dignity and independence.",
    image: new URL("@/assets/program1.jpg", import.meta.url).href,
    category: "Women's Empowerment",
    icon: "fas fa-female",
    features: [
      "Vocational skills training",
      "Micro-grant funding",
      "Psychosocial counseling",
      "Business mentorship",
    ],
  },
  {
    title: "Girl-Child Education & Advocacy",
    description:
      "Breaking barriers to education through scholarships, mentorship programs, and advocacy campaigns that ensure vulnerable girls stay in school and reach their full potential.",
    image: new URL("@/assets/program2.jpg", import.meta.url).href,
    category: "Education",
    icon: "fas fa-graduation-cap",
    features: [
      "Educational scholarships",
      "Mentorship programs",
      "School supplies provision",
      "Advocacy campaigns",
    ],
  },
  {
    title: "Community Development",
    description:
      "Holistic community interventions that address systemic issues affecting marginalized families, creating sustainable change at the grassroots level.",
    image: new URL("@/assets/program3.jpg", import.meta.url).href,
    category: "Community Support",
    icon: "fas fa-home",
    features: [
      "Social welfare programs",
      "Healthcare initiatives",
      "Infrastructure support",
      "Community organizing",
    ],
  },
]

// Impact Stats
const impactStats = [
  { label: "Beneficiaries", value: 850, icon: "fas fa-users" },
  { label: "Communities", value: 35, icon: "fas fa-map-marker-alt" },
  { label: "Programs", value: 12, icon: "fas fa-hand-holding-heart" },
]
</script>
