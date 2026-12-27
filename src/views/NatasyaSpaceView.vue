<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 1. State Loading Screen Hello Kitty + API State
const isLoading = ref(true)
const errorMessage = ref('')
const projects = ref([])

const API_URL = 'https://6af9cd106d8b86fb22d73dc5.mockapi.io/api/v1/projects'

const fetchProjects = async () => {
  isLoading.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(API_URL)
    if (!response.ok) {
      throw new Error('Gagal mengambil data proyek dari server.')
    }
    const data = await response.json()
    projects.value = data
  } catch (err) {
    errorMessage.value = err.message || 'Terjadi kesalahan saat memuat data.'
  } finally {
    setTimeout(() => {
      isLoading.value = false
    }, 1500)
  }
}

onMounted(() => {
  fetchProjects()
})

// 2. Fungsi Kembali ke Halaman Sebelumnya
const goHome = () => {
  router.push('/#projects')
}

// 3. State Pencarian
const searchQuery = ref('')

// 4. Filter Proyek (Hanya berdasarkan title, tech, atau category)
const filteredProjects = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return projects.value

  return projects.value.filter((p) => {
    return (
      (p.title && p.title.toLowerCase().includes(query)) ||
      (p.tech && String(p.tech).toLowerCase().includes(query)) ||
      (p.category && p.category.toLowerCase().includes(query))
    )
  })
})

</script>

<template>
  <div class="min-h-screen w-full bg-[#FAFAFA] relative overflow-x-hidden">
    <!-- 1. LOADING SCREEN HELLO KITTY (MINIMALIS) -->
    <Transition name="fade-loader">
      <div
        v-if="isLoading"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF5FA] via-[#FCE7F3] to-[#F7F4FF] px-6 text-center"
      >
        <div class="animate-kitty-bounce mb-6 relative">
          <svg width="108" height="92" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-sm">
            <ellipse cx="60" cy="58" rx="44" ry="34" fill="#FFFFFF" stroke="#27272A" stroke-width="3.2" />
            <path d="M26 38L20 14L44 26" fill="#FFFFFF" stroke="#27272A" stroke-width="3.2" stroke-linejoin="round" />
            <path d="M94 38L100 14L76 26" fill="#FFFFFF" stroke="#27272A" stroke-width="3.2" stroke-linejoin="round" />
            <g transform="translate(80, 24) rotate(18)">
              <ellipse cx="-10" cy="0" rx="10" ry="7" fill="#F472B6" stroke="#27272A" stroke-width="2.5" />
              <ellipse cx="10" cy="0" rx="10" ry="7" fill="#F472B6" stroke="#27272A" stroke-width="2.5" />
              <circle cx="0" cy="0" r="5" fill="#F9A8D4" stroke="#27272A" stroke-width="2.5" />
            </g>
            <ellipse cx="40" cy="59" rx="3.2" ry="4.6" fill="#27272A" />
            <ellipse cx="80" cy="59" rx="3.2" ry="4.6" fill="#27272A" />
            <ellipse cx="60" cy="65" rx="4.5" ry="3.2" fill="#FACC15" stroke="#27272A" stroke-width="2" />
            <path d="M12 56H28" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
            <path d="M14 66H28" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
            <path d="M18 76H30" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
            <path d="M108 56H92" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
            <path d="M106 66H92" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
            <path d="M102 76H90" stroke="#27272A" stroke-width="2.6" stroke-linecap="round" />
          </svg>
        </div>

        <h2 class="text-xl md:text-2xl font-extrabold text-zinc-900 tracking-tight mb-2">
          Halo, Selamat datang di
          <span class="text-[#EC4899]">Ruang Ide Natasya</span>
        </h2>
        <p class="text-xs text-zinc-500 mb-5">Menyiapkan koleksi proyek terbaik untukmu...</p>

        <div class="flex items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full bg-[#F472B6] animate-bounce [animation-delay:-0.3s]"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-[#C084FC] animate-bounce [animation-delay:-0.15s]"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-[#F9A8D4] animate-bounce"></span>
        </div>
      </div>
    </Transition>

    <!-- KONTEN UTAMA -->
    <main class="max-w-6xl mx-auto px-6 py-10 md:py-14">
            <div class="mb-8">
        <button
  @click="goHome"
  class="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200/90 text-xs font-semibold text-pink-700 shadow-2xs transition cursor-pointer"
>
        >
          <span class="transition-transform group-hover:-translate-x-0.5"></span>
          <span> Kembali ke Home </span>
          <!-- Ikon Pita Hello Kitty Mini -->
          <svg
            viewBox="0 0 24 24"
            class="w-4 h-4 fill-pink-400 stroke-pink-600"
            stroke-width="1.5"
            stroke-linejoin="round"
          >
            <path d="M12 12 C9 8, 3 7, 3 12 C3 17, 9 16, 12 12 Z" />
            <path d="M12 12 C15 8, 21 7, 21 12 C21 17, 15 16, 12 12 Z" />
            <circle cx="12" cy="12" r="2.6" class="fill-pink-300" />
          </svg>
        </button>
      </div>


      <!-- HERO BANNER BABY PINK -->
      <section class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FCE7F3] via-[#FDF2F8] to-[#FCE7F3] border border-pink-100 p-8 md:p-12 mb-10 shadow-xs">
        <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="space-y-3 max-w-xl">
            <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
              INFORMATION SYSTEM
            </p>
            <h1 class="text-3xl md:text-5xl font-extrabold text-zinc-900 tracking-tight">
              Ruang Ide Natasya
            </h1>
            <p class="text-sm text-zinc-600 leading-relaxed">
              Mahasiswa Sistem Informasi yang senang merancang solusi digital, dari arsitektur enterprise dan audit TI sampai UI/UX dan website.
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <span class="px-4 py-1.5 rounded-full bg-white text-[11px] font-semibold text-zinc-800 shadow-xs border border-pink-100">BPMN</span>
            <span class="px-4 py-1.5 rounded-full bg-white text-[11px] font-semibold text-zinc-800 shadow-xs border border-pink-100">Figma</span>
            <span class="px-4 py-1.5 rounded-full bg-white text-[11px] font-semibold text-zinc-800 shadow-xs border border-pink-100">Analisis Kebutuhan</span>
            <span class="px-4 py-1.5 rounded-full bg-white text-[11px] font-semibold text-zinc-800 shadow-xs border border-pink-100">Website</span>
          </div>
        </div>
      </section>

   <!-- 3. PENCARIAN PROYEK -->
   <div class="mb-10">
     <div class="relative max-w-md">
       <input
         v-model="searchQuery"
         type="text"
         placeholder="Cari proyek (misal: website, audit, UI/UX)..."
         class="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-zinc-200/80 shadow-xs text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-300 transition"
       />
       <!-- Ikon Kaca Pembesar -->
       <svg
         xmlns="http://www.w3.org/2000/svg"
         class="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
         fill="none"
         viewBox="0 0 24 24"
         stroke="currentColor"
         stroke-width="2"
       >
         <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
       </svg>
       <!-- Tombol Hapus (muncul saat ada teks) -->
       <button
         v-if="searchQuery"
         @click="searchQuery = ''"
         class="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 text-xs font-bold cursor-pointer"
         title="Hapus pencarian"
       >
         ✕
       </button>
     </div>
   </div>

      <!-- ERROR STATE -->
      <div
        v-if="!isLoading && errorMessage"
        class="rounded-3xl border border-pink-200 bg-pink-50/70 p-10 text-center space-y-4"
      >
        <p class="text-sm font-semibold text-[#BE185D]">{{ errorMessage }}</p>
        <button
          @click="fetchProjects"
          class="px-5 py-2 rounded-full bg-[#DB2777] hover:bg-[#BE185D] text-white text-xs font-semibold transition cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>

      <!-- EMPTY STATE -->
      <div
        v-else-if="!isLoading && filteredProjects.length === 0"
        class="rounded-3xl border border-zinc-200 bg-white p-10 text-center space-y-3"
      >
        <p class="text-sm font-bold text-zinc-800">
          Proyek dengan kata kunci "{{ searchQuery }}" tidak ditemukan
        </p>
        <p class="text-xs text-zinc-500">
          Coba gunakan kata kunci lain yang sesuai dengan judul, deskripsi, atau teknologi proyek.
        </p>
        <button
          @click="searchQuery = ''"
          class="mt-2 px-4 py-2 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-xs font-semibold text-pink-700 transition cursor-pointer"
        >
          Reset Pencarian
        </button>
      </div>

      <!-- 4. GRID KARTU PROYEK -->
      <TransitionGroup
        v-else
        name="project-card"
        tag="div"
        class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <article
          v-for="item in filteredProjects"
          :key="item.id"
          class="group bg-white rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-all duration-300 p-4 flex flex-col justify-between"
        >
          <div>
            <div :class="[item.bgPlaceholder, 'rounded-2xl overflow-hidden aspect-[4/3] mb-5 relative']">
              <img
                v-if="item.cover"
                :src="item.cover"
                :alt="item.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div v-else class="w-full h-full flex items-center justify-center relative">
                <div class="w-24 h-24 rounded-full bg-white/35 absolute -bottom-6 -right-6"></div>
              </div>
            </div>

            <h3 class="text-base font-bold text-zinc-900 mb-2 text-justify">
              {{ item.title }}
            </h3>
            <p class="text-xs text-zinc-500 leading-relaxed mb-6 text-justify">
              {{ item.desc }}
            </p>
          </div>

           <div class="flex items-center justify-between pt-3 border-t border-zinc-100 text-[11px]">
            <span class="text-zinc-400 font-medium">{{ item.tech }}</span>
            <RouterLink
              :to="`/ruang-ide/natasya/${item.id}`"
              class="inline-flex items-center gap-1 font-semibold text-zinc-800 hover:text-[#DB2777] transition"
            >
              Lihat <span class="transition-transform group-hover:translate-x-0.5">→</span>
            </RouterLink>
          </div>
        </article>
      </TransitionGroup>
    </main>
  </div>
</template>

<style scoped>

@keyframes kittyBounce {
  0%, 100% {
    transform: translateY(0px) rotate(-2deg);
  }
  50% {
    transform: translateY(-10px) rotate(2deg);
  }
}
.animate-kitty-bounce {
  animation: kittyBounce 2s ease-in-out infinite;
}

.fade-loader-leave-active {
  transition: opacity 0.55s ease, transform 0.55s ease;
}
.fade-loader-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

.project-card-enter-active,
.project-card-leave-active {
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-card-enter-from,
.project-card-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.96);
}
.project-card-move {
  transition: transform 0.4s ease;
}
</style>
