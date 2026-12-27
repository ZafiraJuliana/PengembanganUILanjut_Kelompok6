<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// State Pop-up / Welcome Screen Ruth
const showWelcome = ref(true)
const searchQuery = ref('')

const enterSpace = () => {
  showWelcome.value = false
}

const goToProjects = () => {
  router.push('/#projects')
}

onMounted(() => {
  setTimeout(() => {
    showWelcome.value = false
  }, 4500)
})

// 4 Data Proyek Dummy Ruth (lokal, tanpa API)
const projects = ref([
  {
    id: 1,
    category: 'UI/UX',
    title: 'Design System Aplikasi Lifestyle',
    desc: 'Menyusun komponen UI yang konsisten mulai dari typography, color palette, hingga button states di Figma.',
    tech: ['Figma', 'Design System'],
    bgClass: 'bg-[#E0F2FE]',
    dotClass: 'bg-[#38BDF8]',
  },
  {
    id: 2,
    category: 'Wireframing',
    title: 'User Flow & Wireframe E-Learning',
    desc: 'Merancang alur belajar yang rapi dan mudah dipahami dari low-fidelity wireframe hingga interactive prototype.',
    tech: ['Wireframe', 'Prototyping'],
    bgClass: 'bg-[#DBEAFE]',
    dotClass: 'bg-[#60A5FA]',
  },
  {
    id: 3,
    category: 'Research',
    title: 'Usability Testing Portal Akademik',
    desc: 'Melakukan riset kebutuhan pengguna dan pengujian kemudahan antarmuka untuk meningkatkan kenyamanan mahasiswa.',
    tech: ['User Research', 'Usability Testing'],
    bgClass: 'bg-[#E0E7FF]',
    dotClass: 'bg-[#818CF8]',
  },
  {
    id: 4,
    category: 'Website',
    title: 'Landing Page Studio Kreatif',
    desc: 'Mengubah hasil desain UI menjadi halaman website responsif yang bersih, ringan, dan nyaman dilihat di berbagai layar.',
    tech: ['Vue.js', 'Tailwind CSS'],
    bgClass: 'bg-[#CFFAFE]',
    dotClass: 'bg-[#22D3EE]',
  },
])

// Pencarian khusus berdasarkan title, category, dan tech saja
const filteredProjects = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return projects.value

  return projects.value.filter((p) => {
    const techText = Array.isArray(p.tech) ? p.tech.join(' ') : String(p.tech || '')
    return (
      (p.title && String(p.title).toLowerCase().includes(query)) ||
      (p.category && String(p.category).toLowerCase().includes(query)) ||
      techText.toLowerCase().includes(query)
    )
  })
})
</script>

<template>
  <div class="w-full min-h-screen bg-white text-zinc-900 relative">
    <!-- POP-UP / WELCOME SCREEN ANIMASI RUTH BACA BUKU -> TARUH -> LAMBAI -->
    <Transition
      leave-active-class="transition duration-500 ease-out"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="showWelcome"
        class="fixed inset-0 z-50 flex items-center justify-center bg-sky-50/95 backdrop-blur-sm px-6"
      >
        <div
          class="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-2 border-sky-200 max-w-sm w-full text-center space-y-5"
        >
          <div class="w-44 h-44 mx-auto rounded-full bg-sky-100/70 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 200 200" class="w-40 h-40" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M58 92 C54 50, 146 50, 142 92 L146 138 C146 146, 54 146, 54 138 Z"
                fill="#1E293B"
              />
              <path
                d="M62 175 C62 138, 138 138, 138 175 Z"
                fill="#7DD3FC"
                stroke="#0284C7"
                stroke-width="2.5"
              />
              <path d="M84 140 L100 154 L116 140" fill="#FFFFFF" stroke="#0284C7" stroke-width="2" />
              <g class="ruth-wave-hand">
                <ellipse cx="144" cy="144" rx="10" ry="18" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.5" />
                <circle cx="144" cy="126" r="8" fill="#FDE6D2" stroke="#D97706" stroke-width="1.5" />
              </g>
              <ellipse cx="56" cy="148" rx="9" ry="16" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.5" transform="rotate(18 56 148)" />
              <rect x="92" y="122" width="16" height="20" rx="6" fill="#FDE6D2" />
              <circle cx="100" cy="92" r="32" fill="#FDE6D2" stroke="#D97706" stroke-width="1.5" />
              <path
                d="M68 86 C68 58, 132 58, 132 86 C122 72, 108 68, 100 76 C92 68, 78 72, 68 86 Z"
                fill="#1E293B"
              />
              <g stroke="#334155" stroke-width="2.2" fill="none">
                <circle cx="86" cy="93" r="9" />
                <circle cx="114" cy="93" r="9" />
                <path d="M95 93 H105" />
              </g>
              <g class="ruth-blink">
                <circle cx="86" cy="93" r="3" fill="#0F172A" />
                <circle cx="114" cy="93" r="3" fill="#0F172A" />
              </g>
              <ellipse cx="75" cy="103" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.65" />
              <ellipse cx="125" cy="103" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.65" />
              <path
                d="M93 107 Q100 113 107 107"
                fill="none"
                stroke="#92400E"
                stroke-width="2.2"
                stroke-linecap="round"
              />
              <g class="ruth-book">
                <path
                  d="M64 128 L100 134 L100 162 L64 156 Z"
                  fill="#38BDF8"
                  stroke="#0284C7"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
                <path
                  d="M136 128 L100 134 L100 162 L136 156 Z"
                  fill="#38BDF8"
                  stroke="#0284C7"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
                <path d="M68 131 L98 136 L98 158 L68 153 Z" fill="#FFFFFF" />
                <path d="M132 131 L102 136 L102 158 L132 153 Z" fill="#FFFFFF" />
              </g>
            </svg>
          </div>

          <div class="space-y-2">
            <p class="text-[11px] font-bold tracking-widest uppercase text-sky-500">
              Welcome Message
            </p>
            <h2 class="text-xl font-extrabold text-zinc-900 leading-snug">
              Halo, aku Ruth.<br />Selamat Datang di Ruang Ide Ruth!
            </h2>
          </div>

          <button
            @click="enterSpace"
            class="px-7 py-2.5 rounded-full bg-sky-400 hover:bg-sky-500 text-white font-bold text-xs shadow-sm transition cursor-pointer"
          >
            Masuk ke Ruang Ide →
          </button>
        </div>
      </div>
    </Transition>

    <!-- KONTEN UTAMA RUANG IDE RUTH -->
    <div class="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <!-- Tombol Kembali ke bagian Menu Project -->
      <div>
        <button
          @click="goToProjects"
          class="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200/90 text-xs font-semibold text-sky-700 shadow-2xs transition cursor-pointer"
        >
          <span class="transition-transform group-hover:-translate-x-0.5">←</span>
          <span>Kembali ke Project</span>
        </button>
      </div>

      <!-- 1. HERO BANNER (Tema Baby Blue) -->
      <section class="bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#DBEAFE] rounded-3xl p-8 md:p-12 border border-sky-100 shadow-xs">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-3 max-w-xl">
            <p class="text-[10px] font-bold tracking-widest uppercase text-sky-600">
              INFORMATION SYSTEM
            </p>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900">
              Ruang Ide Ruth
            </h1>
            <p class="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Mahasiswa Sistem Informasi yang senang merancang tampilan yang rapi, nyaman dan mudah digunakan, berangkat dari kebutuhan penggunanya.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in ['Figma', 'Wireframe', 'User Research', 'Website']"
              :key="skill"
              class="px-4 py-1.5 rounded-full bg-white/90 border border-sky-200/80 text-xs font-semibold text-zinc-700 shadow-2xs"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </section>

      <!-- 2. PENCARIAN PROYEK (Tanpa Filter Tab) -->
      <div class="relative max-w-md">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari proyek (judul, kategori, atau tech)..."
          class="w-full pl-11 pr-10 py-3 rounded-full bg-sky-50/70 border border-sky-200/90 text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:bg-white transition"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4 text-sky-600 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
        </svg>
        <button
          v-if="searchQuery"
          @click="searchQuery = ''"
          class="absolute right-3.5 top-1/2 -translate-y-1/2 text-sky-700 hover:text-sky-900 text-xs font-bold cursor-pointer"
          title="Hapus pencarian"
        >
          ✕
        </button>
      </div>

      <!-- EMPTY STATE -->
      <div
        v-if="filteredProjects.length === 0"
        class="rounded-3xl border border-sky-100 bg-white p-10 text-center space-y-3"
      >
        <p class="text-sm font-bold text-zinc-800">
          Proyek dengan kata kunci "{{ searchQuery }}" tidak ditemukan
        </p>
        <button
          @click="searchQuery = ''"
          class="px-4 py-2 rounded-full bg-sky-100 hover:bg-sky-200 text-xs font-semibold text-sky-900 transition cursor-pointer"
        >
          Reset Pencarian
        </button>
      </div>

      <!-- 3. GRID 4 PROYEK DUMMY -->
      <div v-else class="grid md:grid-cols-3 gap-6 pb-16">
        <article
          v-for="item in filteredProjects"
          :key="item.id"
          class="bg-white rounded-2xl border border-sky-100 shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
        >
          <div>
            <div :class="[item.bgClass, 'rounded-xl p-5 h-44 flex flex-col justify-between mb-5']">
              <div class="flex items-center justify-between">
                <span class="text-[9px] font-bold tracking-wider uppercase text-zinc-600">
                  {{ item.category }}
                </span>
                <span :class="[item.dotClass, 'w-2.5 h-2.5 rounded-full']"></span>
              </div>
              <p class="text-sm font-bold text-zinc-900 leading-snug text-justify">
                {{ item.title }}
              </p>
            </div>

            <p class="text-[10px] font-bold tracking-widest uppercase text-sky-600 mb-1">
              {{ item.category }}
            </p>
            <h3 class="text-base font-bold text-zinc-900 mb-2 text-justify">{{ item.title }}</h3>
            <p class="text-xs text-zinc-500 leading-relaxed mb-5 text-justify">
              {{ item.desc }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100">
            <span
              v-for="t in item.tech"
              :key="t"
              class="px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 text-[10px] font-medium border border-sky-100"
            >
              {{ t }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ruth-book {
  animation: readAndPutDown 4s ease-in-out forwards;
}

@keyframes readAndPutDown {
  0%, 35% {
    transform: translateY(-10px);
    opacity: 1;
  }
  55% {
    transform: translateY(34px);
    opacity: 0.9;
  }
  100% {
    transform: translateY(42px);
    opacity: 0;
  }
}

.ruth-wave-hand {
  transform-origin: 144px 158px;
  animation: waveAfterBook 4s ease-in-out infinite;
}

@keyframes waveAfterBook {
  0%, 45% {
    transform: rotate(0deg);
  }
  58% {
    transform: rotate(-22deg);
  }
  68% {
    transform: rotate(18deg);
  }
  78% {
    transform: rotate(-22deg);
  }
  88% {
    transform: rotate(18deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

.ruth-blink {
  transform-origin: 100px 93px;
  animation: ruthBlink 3.5s infinite;
}

@keyframes ruthBlink {
  0%, 92%, 100% {
    transform: scaleY(1);
  }
  95%, 97% {
    transform: scaleY(0.1);
  }
}
</style>