import { createApp } from 'vue'
import App from './App.vue'
import './main.css'

import { createRouter, createWebHistory } from 'vue-router'

// Views
import Home from './views/Home.vue'
import About from './views/About.vue'
import Programs from './views/Programs.vue'
import Gallery from './views/Gallery.vue'
import Contact from './views/Contact.vue'
import Donate from './views/Donate.vue'
import NotFound from './views/NotFound.vue'


// Plugins
import 'aos/dist/aos.css'
import AOS from 'aos'
import '@fortawesome/fontawesome-free/css/all.min.css'

// Routes
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', name: 'about', component: About },
  { path: '/programs', name: 'programs', component: Programs },
  { path: '/gallery', name: 'gallery', component: Gallery },
  { path: '/contact', name: 'contact', component: Contact },
  { path: '/donate', name: 'donate', component: Donate },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },

]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0, behavior: 'smooth' }
  }
})

// Initialize AOS
AOS.init({ 
  duration: 1000, 
  once: true, 
  offset: 50,
  easing: 'ease-out-cubic'
})

const app = createApp(App)

app.use(router)
app.mount('#app')