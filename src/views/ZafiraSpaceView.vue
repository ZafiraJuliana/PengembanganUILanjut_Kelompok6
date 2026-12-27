<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// State Pop-up / Welcome Screen Nailong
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
  }, 4000)
})

// Data proyek lokal Zafira (edit/tambah di sini kalau mau mengubah isi Zafira)
const projects = ref([
  {
    id: 1,
    category: 'Deploy',
    title: 'Mendeploy Website Memoo',
    desc: 'Website Memoо dikembangkan sebagai platform digital untuk membantu mahasiswa mencatat dan mengelola materi perkuliahan secara lebih praktis. Proyek ini mencakup pengembangan antarmuka, fitur login, serta proses deployment website menggunakan Microsoft Azure agar dapat diakses secara online.',
    tech: ['Microsoft Azure', 'Deployment'],
    bgClass: 'bg-[#FEF9C3]',
    dotClass: 'bg-[#FACC15]',
  },
  {
    id: 2,
    category: 'UI/UX & Web Development',
    title: 'Perancangan Website BookMyspace',
    desc: 'Perancangan antarmuka dan pengembangan website pemesanan ruang kerja online dengan alur navigasi yang praktis.',
    tech: ['Figma', 'Laravel', 'HTML/CSS'],
    bgClass: 'bg-[#FFEDD5]',
    dotClass: 'bg-[#FB923C]',
  },
  {
    id: 3,
    category: 'UI/UX Design',
    title: 'Redisign Website Ekraf Hub',
    desc: 'Perancangan ulang tampilan dan struktur informasi website Ekraf Hub agar lebih terstruktur dan mudah diakses.',
    tech: ['Figma', 'UI/UX'],
    bgClass: 'bg-[#FEF3C7]',
    dotClass: 'bg-[#F59E0B]',
  },
])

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
    <!-- POP-UP / WELCOME SCREEN ANIMASI NAILONG -->
    <Transition
      leave-active-class="transition duration-500 ease-out"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="showWelcome"
        class="fixed inset-0 z-50 flex items-center justify-center bg-amber-50/95 backdrop-blur-sm px-6"
      >
        <div
          class="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-2 border-amber-200 max-w-sm w-full text-center space-y-5"
        >
          <div class="w-40 h-40 mx-auto rounded-full bg-amber-100/70 flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 200 200"
              class="w-36 h-36 nailong-bounce"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M125 140 Q168 135 162 108 Q158 100 150 112 Q142 125 125 128 Z"
                fill="#FACC15"
                stroke="#CA8A04"
                stroke-width="3"
                class="nailong-tail"
              />
              <ellipse cx="100" cy="128" rx="44" ry="46" fill="#FDE047" stroke="#CA8A04" stroke-width="3" />
              <ellipse cx="96" cy="136" rx="28" ry="30" fill="#FEF9C3" />
              <ellipse
                cx="54"
                cy="122"
                rx="11"
                ry="16"
                fill="#FDE047"
                stroke="#CA8A04"
                stroke-width="3"
                class="nailong-wave"
              />
              <ellipse cx="144" cy="128" rx="11" ry="15" fill="#FDE047" stroke="#CA8A04" stroke-width="3" transform="rotate(-15 144 128)" />
              <ellipse cx="80" cy="170" rx="14" ry="9" fill="#FACC15" stroke="#CA8A04" stroke-width="3" />
              <ellipse cx="118" cy="170" rx="14" ry="9" fill="#FACC15" stroke="#CA8A04" stroke-width="3" />
              <circle cx="96" cy="78" r="42" fill="#FDE047" stroke="#CA8A04" stroke-width="3" />
              <path d="M90 36 Q96 22 102 36" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round" />
              <path d="M110 40 Q118 28 122 44" fill="#FACC15" stroke="#CA8A04" stroke-width="3" stroke-linejoin="round" />
              <ellipse cx="69" cy="86" rx="7" ry="4" fill="#FCA5A5" opacity="0.7" />
              <ellipse cx="121" cy="86" rx="7" ry="4" fill="#FCA5A5" opacity="0.7" />
              <g class="nailong-blink">
                <circle cx="79" cy="74" r="6" fill="#18181B" />
                <circle cx="81" cy="72" r="2" fill="#FFFFFF" />
                <circle cx="111" cy="74" r="6" fill="#18181B" />
                <circle cx="113" cy="72" r="2" fill="#FFFFFF" />
              </g>
              <path
                d="M84 86 Q95 98 106 86"
                fill="none"
                stroke="#854D0E"
                stroke-width="3.5"
                stroke-linecap="round"
              />
            </svg>
          </div>

          <div class="space-y-2">
            <p class="text-[11px] font-bold tracking-widest uppercase text-amber-500">
              Welcome Message
            </p>
            <h2 class="text-xl font-extrabold text-zinc-900 leading-snug">
              Halo, aku Nailong.<br />Selamat Datang di Ruang Ide Zafira!
            </h2>
          </div>

          <button
            @click="enterSpace"
            class="px-7 py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-zinc-900 font-bold text-xs shadow-sm transition cursor-pointer"
          >
            Masuk ke Ruang Ide →
          </button>
        </div>
      </div>
    </Transition>

    <!-- KONTEN UTAMA RUANG IDE ZAFIRA -->
    <div class="max-w-6xl mx-auto px-6 py-10 space-y-8">
      <!-- Tombol Kembali ke bagian Project -->
      <div>
        <button
          @click="goToProjects"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-xs font-semibold text-amber-800 transition cursor-pointer"
        >
          <span>←</span> Kembali ke Project
        </button>
      </div>

      <!-- 1. HERO BANNER (Tema Kuning Nailong) -->
      <section class="bg-gradient-to-br from-[#FFFBEB] via-[#FEF9C3] to-[#FEF3C7] rounded-3xl p-8 md:p-12 border border-amber-100 shadow-xs">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-3 max-w-xl">
            <p class="text-[10px] font-bold tracking-widest uppercase text-amber-600">
              INFORMATION SYSTEM
            </p>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight text-zinc-900">
              Ruang Ide Zafira
            </h1>
            <p class="text-xs md:text-sm text-zinc-600 leading-relaxed">
              Mahasiswa Sistem Informasi yang tertarik mengubah kebutuhan dan proses bisnis menjadi rancangan sistem, desain UI/UX, dan website.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="skill in ['BPMN', 'Figma', 'UML', 'Website']"
              :key="skill"
              class="px-4 py-1.5 rounded-full bg-white/90 border border-amber-200/80 text-xs font-semibold text-zinc-700 shadow-2xs"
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
          class="w-full pl-11 pr-10 py-3 rounded-full bg-amber-50/60 border border-amber-200/90 text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:bg-white transition"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4 text-amber-600 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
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
          class="absolute right-3.5 top-1/2 -translate-y-1/2 text-amber-700 hover:text-amber-900 text-xs font-bold cursor-pointer"
          title="Hapus pencarian"
        >
          ✕
        </button>
      </div>

      <!-- EMPTY STATE -->
      <div
        v-if="filteredProjects.length === 0"
        class="rounded-3xl border border-amber-100 bg-white p-10 text-center space-y-3"
      >
        <p class="text-sm font-bold text-zinc-800">
          Proyek dengan kata kunci "{{ searchQuery }}" tidak ditemukan
        </p>
        <button
          @click="searchQuery = ''"
          class="px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 text-xs font-semibold text-amber-900 transition cursor-pointer"
        >
          Reset Pencarian
        </button>
      </div>

<!-- 3. GRID PROYEK LOKAL ZAFIRA -->
      <div v-else class="grid md:grid-cols-3 gap-6 pb-16">
        <article
          v-for="item in filteredProjects"
          :key="item.id"
          class="bg-white rounded-2xl border border-amber-100 shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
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

            <p class="text-[10px] font-bold tracking-widest uppercase text-amber-600 mb-1">
              {{ item.category }}
            </p>
            <h3 class="text-base font-bold text-zinc-900 mb-2 text-justify">{{ item.title }}</h3>
            <p class="text-xs text-zinc-500 leading-relaxed mb-5 text-justify">
              {{ item.desc }}
            </p>
          </div>

<div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100">
  <div class="flex flex-wrap gap-1.5">
    <span
      v-for="t in item.tech"
      :key="t"
      class="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-[10px] font-medium border border-amber-100"
    >
      {{ t }}
    </span>
  </div>

  <RouterLink
    :to="{ name: 'zafira-project-detail', params: { id: item.id } }"
    class="px-3.5 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 text-[11px] font-bold text-amber-900 transition"
  >
    Lihat →
  </RouterLink>
</div>
        </article>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nailong-bounce {
  animation: bounce-soft 1.8s ease-in-out infinite;
}

@keyframes bounce-soft {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.nailong-wave {
  transform-origin: 58px 132px;
  animation: wave-hand 1.1s ease-in-out infinite;
}

@keyframes wave-hand {
  0%, 100% { transform: rotate(-18deg); }
  50% { transform: rotate(22deg); }
}

.nailong-tail {
  transform-origin: 125px 132px;
  animation: wag-tail 1.4s ease-in-out infinite;
}

@keyframes wag-tail {
  0%, 100% { transform: rotate(-6deg); }
  50% { transform: rotate(10deg); }
}

.nailong-blink {
  transform-origin: 95px 74px;
  animation: blink-eyes 3.5s infinite;
}

@keyframes blink-eyes {
  0%, 92%, 100% { transform: scaleY(1); }
  95%, 97% { transform: scaleY(0.1); }
}
</style>
