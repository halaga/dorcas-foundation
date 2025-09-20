<template>
  <div>
    <!-- Hero Section -->
    <Hero
      title="Support Our Mission"
      subtitle="Your contribution empowers women, widows, and girls across Nigeria"
      :bgImage="donateHero"
    />

    <!-- Donation Section -->
    <section class="py-20 bg-gradient-to-br from-gray-50 via-white to-amber-50/30 relative overflow-hidden">
      <!-- Background Pattern -->
      <div
        class="absolute inset-0 bg-cover bg-center opacity-10"
        :style="{ backgroundImage: `url(${bgPattern})` }"
      ></div>

      <div class="max-w-5xl mx-auto px-6 relative z-10 space-y-16">
        <!-- Donation Form Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-gray-100" data-aos="fade-up">
          <!-- Header -->
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-gray-800 mb-2">Make a Donation</h3>
            <p class="text-gray-600">Select an amount, frequency, or enter your own</p>
          </div>

          <!-- Frequency -->
          <div class="flex justify-center gap-4 mb-8">
            <button
              v-for="option in frequencyOptions"
              :key="option"
              @click="donationFrequency = option"
              class="px-5 py-2 rounded-full text-sm font-semibold transition border"
              :class="donationFrequency === option
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'"
            >
              {{ option }}
            </button>
          </div>

          <!-- Quick Amounts -->
          <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <button
              v-for="amount in quickAmounts"
              :key="amount.value"
              @click="selectAmount(amount.value)"
              class="p-4 rounded-xl border-2 transition text-center hover:scale-105"
              :class="selectedAmount === amount.value
                ? 'border-amber-500 bg-amber-50 shadow-lg'
                : 'border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50'"
            >
              <div class="text-lg md:text-xl font-bold text-gray-800">₦{{ formatNumber(amount.value) }}</div>
              <div class="text-sm text-gray-600 mt-1">{{ amount.description }}</div>
            </button>
          </div>

          <!-- Custom Amount -->
          <div class="mb-8">
            <label class="block text-sm font-medium text-gray-700 mb-2">Custom Amount</label>
            <div class="relative flex items-center">
              <span class="absolute left-4 text-xl font-bold text-gray-600">₦</span>
              <input
                type="number"
                v-model="customAmount"
                @input="onCustomAmountChange"
                placeholder="Enter amount"
                min="100"
                class="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-lg text-lg font-semibold focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition"
              />
            </div>
          </div>

          <!-- Donor Info -->
          <div class="mb-8">
            <h4 class="text-lg font-semibold text-gray-800 mb-4">Your Details</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input v-model="donorInfo.name" type="text" placeholder="Full Name *" required
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition" />
              <input v-model="donorInfo.email" type="email" placeholder="Email *" required
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition" />
              <input v-model="donorInfo.phone" type="tel" placeholder="Phone"
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition" />
              <select v-model="donorInfo.purpose"
                class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-amber-500 focus:ring-2 focus:ring-amber-200 transition">
                <option value="">General Support</option>
                <option value="widows">Widows Empowerment</option>
                <option value="education">Girl-Child Education</option>
                <option value="community">Community Development</option>
              </select>
            </div>
          </div>

          <!-- Summary -->
          <div class="bg-gray-50 rounded-xl p-6 mb-6">
            <div class="flex justify-between text-gray-700 mb-2">
              <span>Donation Amount:</span>
              <span class="font-medium">₦{{ formatNumber(finalAmount) }}</span>
            </div>
            <div class="flex justify-between text-gray-700 mb-2">
              <span>Frequency:</span>
              <span class="font-medium">{{ donationFrequency }}</span>
            </div>
            <div class="flex justify-between text-lg font-bold text-gray-800 pt-3 border-t border-gray-300">
              <span>Total:</span>
              <span class="text-amber-600">₦{{ formatNumber(finalAmount) }}</span>
            </div>
          </div>

          <!-- Donate Btn -->
          <button
            @click="initiatePayment"
            :disabled="!canDonate"
            class="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-bold py-4 rounded-lg flex items-center justify-center text-lg shadow-lg transition hover:from-amber-600 hover:to-yellow-700 hover:scale-105 disabled:opacity-50"
          >
            <i class="fas fa-heart mr-2"></i>
            <span v-if="!isProcessing">Donate Now</span>
            <span v-else>Processing...</span>
          </button>

          <!-- Trust -->
          <div class="text-center text-sm text-gray-500 mt-4 flex items-center justify-center gap-2">
            <i class="fas fa-lock text-amber-600"></i> Secure Payment powered by Paystack
          </div>
        </div>

        <!-- Impact Section -->
        <div class="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-2xl p-8 border border-amber-100 space-y-8" data-aos="fade-up">
          <h3 class="text-2xl font-bold text-gray-800">Your Impact</h3>
          <div>
            <div class="flex justify-between text-sm font-medium text-gray-600 mb-2">
              <span>₦{{ formatNumber(totalRaised) }} Raised</span>
              <span>Goal: ₦{{ formatNumber(goalAmount) }}</span>
            </div>
            <div class="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
              <div
                class="bg-gradient-to-r from-amber-500 to-yellow-600 h-4 transition-all duration-700"
                :style="{ width: progressPercent + '%' }"
              ></div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="bg-white rounded-xl p-6 shadow text-center">
              <div class="text-2xl font-bold text-amber-600">{{ formatNumber(beneficiaries) }}+</div>
              <p class="text-sm text-gray-600">Beneficiaries</p>
            </div>
            <div class="bg-white rounded-xl p-6 shadow text-center">
              <div class="text-2xl font-bold text-amber-600">{{ formatNumber(projects) }}</div>
              <p class="text-sm text-gray-600">Projects Funded</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ✅ Success Modal -->
    <div v-if="showSuccessModal" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div class="bg-white rounded-2xl p-8 text-center max-w-md w-full shadow-xl">
        <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
          <i class="fas fa-check-circle"></i>
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-4">Thank You!</h3>
        <p class="text-gray-600 leading-relaxed mb-6">
          Your donation of <span class="font-bold text-amber-600">₦{{ formatNumber(donationAmount) }}</span> was successful.
        </p>
        <button @click="closeSuccessModal" class="bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-amber-600 hover:to-yellow-700 transition">
          Continue
        </button>
      </div>
    </div>

    <!-- ❌ Error Modal -->
    <div v-if="showErrorModal" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div class="bg-white rounded-2xl p-8 text-center max-w-md w-full shadow-xl">
        <div class="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
          <i class="fas fa-times-circle"></i>
        </div>
        <h3 class="text-2xl font-bold text-gray-800 mb-4">Payment Failed</h3>
        <p class="text-gray-600 leading-relaxed mb-6">
          Something went wrong. Please try again or use another method.
        </p>
        <button @click="closeErrorModal" class="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-red-600 hover:to-red-700 transition">
          Try Again
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import Hero from "@/components/Hero.vue"

const donateHero = new URL("@/assets/donate-hero.jpg", import.meta.url).href
const bgPattern = new URL("@/assets/about_bg.jpg", import.meta.url).href

// State
const selectedAmount = ref(0)
const customAmount = ref("")
const isProcessing = ref(false)
const donationAmount = ref(0)
const donationFrequency = ref("One-time")

const showSuccessModal = ref(false)
const showErrorModal = ref(false)

const donorInfo = ref({ name: "", email: "", phone: "", purpose: "" })
const frequencyOptions = ["One-time", "Monthly", "Quarterly"]

const quickAmounts = [
  { value: 5000, description: "School supplies for girls" },
  { value: 10000, description: "Vocational training for widow" },
  { value: 25000, description: "Monthly family support" },
  { value: 50000, description: "Complete empowerment program" },
  { value: 100000, description: "Fund a community workshop" },
]

const totalRaised = ref(3250000)
const goalAmount = ref(5000000)
const beneficiaries = ref(200)
const projects = ref(12)

const progressPercent = computed(() => Math.min((totalRaised.value / goalAmount.value) * 100, 100))
const finalAmount = computed(() => selectedAmount.value || parseInt(customAmount.value) || 0)
const canDonate = computed(() =>
  finalAmount.value >= 100 &&
  donorInfo.value.name.trim() &&
  donorInfo.value.email.trim() &&
  !isProcessing.value
)

const selectAmount = (amount) => {
  selectedAmount.value = amount
  customAmount.value = ""
}
const onCustomAmountChange = () => (selectedAmount.value = 0)
const formatNumber = (n) => new Intl.NumberFormat("en-NG").format(n)

// ✅ Load Paystack script
onMounted(() => {
  if (!window.PaystackPop) {
    const script = document.createElement("script")
    script.src = "https://js.paystack.co/v1/inline.js"
    script.async = true
    document.body.appendChild(script)
  }
})

// ✅ Paystack
const initiatePayment = () => {
  if (!canDonate.value) return
  if (!window.PaystackPop) {
    showErrorModal.value = true
    return
  }

  isProcessing.value = true

  const paystackHandler = window.PaystackPop.setup({
    key: "pk_test_08c351afc4f2371dfaa624ca6ed4f4d51ade978d", // replace with live key
    email: donorInfo.value.email,
    amount: finalAmount.value * 100,
    currency: "NGN",
    ref: `DGF_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
    metadata: {
      ...donorInfo.value,
      frequency: donationFrequency.value,
    },
    callback: () => {
      donationAmount.value = finalAmount.value
      showSuccessModal.value = true
      resetForm()
      isProcessing.value = false
    },
    onClose: () => {
      isProcessing.value = false
      showErrorModal.value = true
    },
  })

  paystackHandler.openIframe()
}

const resetForm = () => {
  selectedAmount.value = 0
  customAmount.value = ""
  donorInfo.value = { name: "", email: "", phone: "", purpose: "" }
  donationFrequency.value = "One-time"
}

// ✅ Close modals
const closeSuccessModal = () => (showSuccessModal.value = false)
const closeErrorModal = () => (showErrorModal.value = false)
</script>
