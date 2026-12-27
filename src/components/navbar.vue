<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const activeSection = ref('home')

const navItems = [
  { id: 'home', label: 'HOME', hash: '' },
  { id: 'about', label: 'ABOUT TEAM', hash: '#about' },
  { id: 'projects', label: 'PROJECT', hash: '#projects' },
  { id: 'contact', label: 'CONTACT', hash: '#contact' },
]

const goToSection = async (item) => {
  activeSection.value = item.id

  if (item.id === 'contact') {
    await router.push('/contact')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (route.path !== '/') {
    await router.push('/' + item.hash)
    setTimeout(() => scrollToId(item.id), 150)
  } else {
    scrollToId(item.id)
  }
}

const scrollToId = (id) => {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}

const handleScroll = () => {
  if (route.path !== '/') return

  const scrollPos = window.scrollY + 180
  const projectsEl = document.getElementById('projects')
  const aboutEl = document.getElementById('about')
  const contactEl = document.getElementById('contact')

  if (contactEl && scrollPos >= contactEl.offsetTop) {
    activeSection.value = 'contact'
  } else if (aboutEl && scrollPos >= aboutEl.offsetTop) {
    activeSection.value = 'about'
  } else if (projectsEl && scrollPos >= projectsEl.offsetTop) {
    activeSection.value = 'projects'
  } else {
    activeSection.value = 'home'
  }
}

watch(
  () => route.path,
  (newPath) => {
    if (newPath.startsWith('/ruang-ide')) {
      activeSection.value = 'projects'
    } else if (newPath === '/contact') {
      activeSection.value = 'contact'
    } else if (newPath === '/') {
      setTimeout(handleScroll, 100)
    }
  },
  { immediate: true }
)

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="sticky top-0 z-40 w-full bg-white/85 backdrop-blur-md border-b border-zinc-100">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo / Brand -->
      <button
        @click="goToSection(navItems[0])"
        class="text-sm font-extrabold tracking-tight text-zinc-900 cursor-pointer"
      >
        TEAM PORTFOLIO
      </button>

      <!-- Menu Navigasi -->
      <nav class="flex items-center gap-6 md:gap-8">
        <button
          v-for="item in navItems"
          :key="item.id"
          @click="goToSection(item)"
          :class="[
            'text-[11px] font-bold tracking-wider uppercase transition-colors duration-200 cursor-pointer',
            activeSection === item.id
              ? 'text-brand-purple'
              : 'text-zinc-500 hover:text-brand-purple'
          ]"
        >
          {{ item.label }}
        </button>
      </nav>
    </div>
  </header>
</template>