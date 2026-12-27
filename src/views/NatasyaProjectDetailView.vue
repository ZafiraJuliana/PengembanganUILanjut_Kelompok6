<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const API_URL = 'https://6af9cd106d8b86fb22d73dc5.mockapi.io/api/v1/projects'

const isLoading = ref(true)
const errorMessage = ref('')
const projects = ref([])
const project = ref(null)
const activeDoc = ref(null)

// Konfigurasi detail khusus untuk 4 proyek utama Natasya
const PROJECT_DETAILS = {
  '1': {
    match: ['tomoro', 'togaf'],
    background:
      'Pertumbuhan bisnis Tomoro Coffee mendorong kebutuhan akan sistem informasi yang mampu mengintegrasikan berbagai proses operasional. Namun, pengelolaan data antarbagian seperti penjualan, inventori, pengadaan, dan keuangan masih menghadapi tantangan integrasi. Oleh karena itu, diperlukan rancangan Enterprise Architecture untuk mendukung efisiensi operasional dan pengelolaan data yang lebih terstruktur.',
    goal:
      'Merancang Enterprise Architecture menggunakan framework TOGAF ADM untuk mengintegrasikan proses bisnis, data, aplikasi, dan teknologi informasi di PT Tomoro Coffee.',
    outcomes: [
      'Rancangan integrasi data melalui aplikasi MANTRA',
      'Pemodelan arsitektur bisnis, data, aplikasi, dan teknologi',
      'Dokumentasi diagram dan matriks arsitektur',
    ],
    toolsDesc:
      'TOGAF ADM, ArchiMate, dan BPMN sebagai acuan utama untuk merancang, memodelkan, dan mendokumentasikan kebutuhan sistem.',
    role:
      'Berkontribusi dalam penyusunan rancangan Enterprise Architecture PT Tomoro Coffee, khususnya melalui analisis proses bisnis, pemodelan arsitektur sistem informasi, serta penyusunan dokumentasi dan diagram pendukung integrasi data.',
    docs: [
      {
        label: 'Value Chain Diagram',
        bg: 'bg-[#FCE7F3]',
        image: '/diagrams/tomoro/Value Chain Diagram.jpg',
        file: '',
        fileName: '',
      },
      {
        label: 'Solution Concept Diagram',
        bg: 'bg-[#EDE9FE]',
        image: '/diagrams/tomoro/solution concept diagram ae.jpg',
        file: '',
        fileName: '',
      },
      {
        label: 'Software Distribution Diagram',
        bg: 'bg-[#E0F2FE]',
        image: '/diagrams/tomoro/Software Distribution diagram.jpg',
        file: '',
        fileName: '',
      },
    ],
  },
  '2': {
    match: ['audit', 'cobit', 'tata kelola'],
    background:
      'Pengelolaan teknologi informasi pada PT Energi Nusantara memiliki sejumlah tantangan dalam aspek keamanan informasi, manajemen perubahan, dan kepatuhan regulasi. Oleh karena itu, dilakukan audit TI untuk mengevaluasi efektivitas tata kelola dan pengendalian TI perusahaan.',
    goal:
      'Mengevaluasi tingkat kapabilitas tata kelola TI menggunakan framework COBIT 2019 serta mengidentifikasi kesenjangan dan memberikan rekomendasi perbaikan.',
    outcomes: [
      'Penyusunan Kertas Kerja Audit (KKA) INS-01 hingga INS-07.',
      'Penilaian kapabilitas tujuh proses COBIT 2019.',
      'Penyusunan laporan audit beserta rekomendasi perbaikan.',
    ],
    toolsDesc:
      'COBIT 2019 sebagai Framework audit dan tata kelola TI.',
    role:
      'Melakukan evaluasi terhadap pengelolaan dan pengendalian teknologi informasi berdasarkan kerangka kerja COBIT 2019, Menyusun Kertas Kerja Audit (KKA), Menganalisis kesenjangan antara kondisi aktual dan target, Mengidentifikasi temuan serta risiko audit, dan Menyusun rekomendasi perbaikan sebagai bagian dari dokumentasi laporan hasil audit.',
    docs: [
      {
        label: 'Kapabilitas Natasya',
        bg: 'bg-[#FCE7F3]',
        image: '/diagrams/PT EN/kapabilitas natasya.png',
        file: '',
        fileName: '',
      },
      {
        label: 'KKA Natasya',
        bg: 'bg-[#EDE9FE]',
        image: '/diagrams/PT EN/KKA natasya.png',
        file: '',
        fileName: '',
      },
      {
        label: 'Laporan Audit Natasya',
        bg: 'bg-[#E0F2FE]',
        image: '/diagrams/PT EN/laporan audit natasya.png',
        file: '',
        fileName: '',
      },
    ],
  },
  '3': {
    match: ['warone', 'ui', 'ux', 'figma', 'desain', 'dashboard'],
    background:
      'Warone merupakan usaha makanan yang dikembangkan dalam mata kuliah Kewirausahaan. Untuk mendukung proses pemesanan dan memberikan kemudahan kepada pelanggan, diperlukan rancangan aplikasi mobile yang memiliki tampilan menarik, mudah dipahami, dan nyaman digunakan.',
    goal:
      'Merancang antarmuka aplikasi mobile Warone agar pelanggan dapat melihat pilihan menu dan melakukan pemesanan makanan dengan lebih mudah melalui perangkat Android.',
    outcomes: [
      'Merancang tampilan antarmuka aplikasi mobile Warone.',
      'Membuat desain halaman menu makanan.',
      'Mengimplementasikan rancangan UI/UX menggunakan Android Studio.',
    ],
    toolsDesc:
      'Android Studio, Figma, Kotlin.',
    role:
      'Dalam proyek ini, saya berperan dalam merancang tampilan dan pengalaman pengguna aplikasi mobile Warone, mulai dari menyusun konsep antarmuka, menentukan tata letak elemen, hingga merancang navigasi agar aplikasi mudah digunakan. Saya juga turut mengimplementasikan rancangan tersebut menggunakan Android Studio sehingga dapat menjadi gambaran sistem pemesanan makanan secara digital.',
    docs: [
      {
        label: 'Tampilan Awal Warone Mobile',
        bg: 'bg-[#FCE7F3]',
        image: '/diagrams/WARONE/TAMPILAN AWAL WARONE MOBILE.png',
        file: '',
        fileName: '',
      },
      {
        label: 'Design Figma Warone Mobile',
        bg: 'bg-[#EDE9FE]',
        image: '/diagrams/WARONE/DESIGN FIGMA WARONE MOBILE.png',
        file: '',
        fileName: '',
      },
    ],
  },
  '4': {
    match: ['simpel', 'web', 'website', 'api', 'sistem', 'analisis kebutuhan'],
    background:
      'Proses pengadaan barang dan jasa di Fakultas Psikologi Universitas Indonesia sebelumnya melibatkan berbagai media, seperti email, WhatsApp, dan Google Drive, sehingga pengelolaan data vendor dan dokumen pengadaan belum terintegrasi. Oleh karena itu, dikembangkan SIMPEL (Sistem Informasi Manajemen Pengadaan Elektronik Langsung), yaitu sistem berbasis web yang mengintegrasikan berbagai tahapan pengadaan dalam satu platform.',
    goal:
      'Mengembangkan sistem informasi berbasis web untuk membantu pengelolaan vendor dan proses pengadaan barang/jasa, mulai dari penyampaian informasi paket, pendaftaran vendor, pengiriman penawaran, evaluasi, hingga negosiasi dan pemantauan hasil pengadaan.',
    outcomes: [
      'Berhasil mengembangkan sistem SIMPEL berbasis web.',
      'Mengimplementasikan fitur negosiasi harga dan evaluasi akhir pengadaan',
      'Mengembangkan fitur riwayat vendor dan laporan hasil pengadaan',
    ],
    toolsDesc:
      'Laravel, PHP, My SQL, Visual Code Studio, Github',
    role:
      'Saya berperan sebagai pengembang sistem yang mengimplementasikan fitur negosiasi harga penawaran, evaluasi akhir pengadaan, status dan riwayat vendor, serta laporan hasil pengadaan. Saya juga menyesuaikan alur dan tampilan fitur agar sesuai dengan kebutuhan sistem SIMPEL.',
    docs: [
      {
        label: 'Dokumentasi SIMPEL',
        bg: 'bg-[#FCE7F3]',
        image: '/diagrams/SIMPEL/SIMPEL.jpeg',
        file: '',
        fileName: '',
      },
    ],
  },
}

const resolveDetailConfig = (p) => {
  if (!p) return null
  const idKey = String(p.id || '')
  if (PROJECT_DETAILS[idKey]) return PROJECT_DETAILS[idKey]

  const titleLower = String(p.title || '').toLowerCase()
  const matched = Object.values(PROJECT_DETAILS).find((cfg) =>
    cfg.match.some((kw) => titleLower.includes(kw))
  )
  return matched || PROJECT_DETAILS['4']
}

const fetchDetail = async () => {
  isLoading.value = true
  errorMessage.value = ''
  activeDoc.value = null

  try {
    const response = await fetch(API_URL)
    if (!response.ok) {
      throw new Error('Gagal memuat detail proyek dari server.')
    }
    const list = await response.json()
    projects.value = Array.isArray(list) ? list : []

    const idParam = String(route.params.id || '')
    project.value =
      projects.value.find((p) => String(p.id) === idParam) || projects.value[0] || null

    if (!project.value) {
      errorMessage.value = 'Detail proyek tidak ditemukan.'
    }
  } catch (err) {
    errorMessage.value = err.message || 'Terjadi kesalahan saat memuat data.'
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchDetail)
watch(() => route.params.id, fetchDetail)

const currentConfig = computed(() => resolveDetailConfig(project.value))

const heroTags = computed(() => {
  if (!project.value) return []
  const rawTech = Array.isArray(project.value.tech)
    ? project.value.tech
    : String(project.value.tech || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)

  const extra = []
  if (project.value.category && !rawTech.includes(project.value.category)) {
    extra.push(project.value.category)
  }
  return [...rawTech, ...extra].slice(0, 3)
})

const backgroundText = computed(() => {
  const p = project.value
  if (!p) return ''
  return p.background || currentConfig.value?.background || ''
})

const goalText = computed(() => {
  const p = project.value
  if (!p) return ''
  return p.goal || currentConfig.value?.goal || ''
})

const outcomesList = computed(() => {
  const p = project.value
  if (!p) return []
  if (Array.isArray(p.outcomes) && p.outcomes.length) return p.outcomes
  return currentConfig.value?.outcomes || []
})

const toolsText = computed(() => {
  const p = project.value
  if (!p) return ''
  if (p.toolsDesc) return p.toolsDesc
  return currentConfig.value?.toolsDesc || ''
})

const roleText = computed(() => {
  const p = project.value
  if (!p) return ''
  return p.role || currentConfig.value?.role || ''
})

const docBoxes = computed(() => {
  const p = project.value
  if (!p) return []

  const titleLower = String(p.title || '').toLowerCase()
  const isSimpel = String(p.id) === '4' || titleLower.includes('simpel')
  if (isSimpel) {
    return currentConfig.value?.docs || []
  }

  if (Array.isArray(p.docs) && p.docs.length) {
    const palette = ['bg-[#FCE7F3]', 'bg-[#EDE9FE]', 'bg-[#E0F2FE]']
    return p.docs.map((d, i) =>
      typeof d === 'string'
        ? { label: d, bg: palette[i % palette.length], image: '', file: '', fileName: '' }
        : {
            label: d.label || `Dokumen ${i + 1}`,
            bg: d.bg || palette[i % palette.length],
            image: d.image || '',
            file: d.file || '',
            fileName: d.fileName || '',
          }
    )
  }

  return currentConfig.value?.docs || []
})

</script>

<template>
  <div class="min-h-screen w-full bg-[#FAFAFA] text-zinc-900">
    <main class="max-w-5xl mx-auto px-6 py-10 md:py-12 space-y-7">
      <!-- Tombol Kembali ke Ruang Ide -->
      <div>
        <RouterLink
          to="/ruang-ide/natasya"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FCE7F3] hover:bg-[#FBCFE8] text-xs font-semibold text-[#DB2777] transition"
        >
          <span>←</span> Kembali ke Ruang Ide
        </RouterLink>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="space-y-6 animate-pulse">
        <div class="h-56 rounded-[2rem] bg-pink-100/70"></div>
        <div class="grid md:grid-cols-2 gap-6">
          <div class="h-36 rounded-3xl bg-white border border-zinc-100"></div>
          <div class="h-36 rounded-3xl bg-white border border-zinc-100"></div>
        </div>
      </div>

      <!-- Error -->
      <div
        v-else-if="errorMessage"
        class="rounded-3xl border border-pink-200 bg-pink-50/70 p-10 text-center space-y-4"
      >
        <p class="text-sm font-semibold text-[#BE185D]">{{ errorMessage }}</p>
        <button
          @click="fetchDetail"
          class="px-5 py-2 rounded-full bg-[#DB2777] text-white text-xs font-semibold cursor-pointer"
        >
          Coba Lagi
        </button>
      </div>

      <!-- Detail Konten -->
      <template v-else-if="project">
        <!-- Hero Card -->
        <section
          class="rounded-[2rem] bg-gradient-to-br from-[#FCE7F3] via-[#FDF2F8] to-[#FCE7F3] border border-pink-100 p-8 md:p-11 space-y-5 shadow-2xs"
        >
          <p class="text-[11px] font-bold tracking-widest uppercase text-zinc-500">
            {{ project.category }}
            <span v-if="project.tech">
              · {{ Array.isArray(project.tech) ? project.tech.join(', ') : project.tech }}
            </span>
          </p>

          <h1 class="text-2xl md:text-4xl font-extrabold text-zinc-900 leading-tight">
            {{ project.title }}
          </h1>

          <p class="text-sm text-zinc-600 leading-relaxed max-w-3xl text-justify">
            {{ project.desc }}
          </p>

          <div class="flex flex-wrap gap-2.5 pt-1">
            <span
              v-for="tag in heroTags"
              :key="tag"
              class="px-4 py-1.5 rounded-full bg-white text-xs font-semibold text-zinc-800 border border-pink-100 shadow-2xs"
            >
              {{ tag }}
            </span>
          </div>
        </section>

        <!-- Latar Belakang & Tujuan -->
        <section class="grid md:grid-cols-2 gap-6">
          <div class="bg-white rounded-3xl border border-zinc-100 p-7 shadow-2xs space-y-3">
            <h2 class="text-lg font-extrabold text-zinc-900">Latar belakang</h2>
            <p class="text-xs md:text-sm text-zinc-600 leading-relaxed text-justify">
              {{ backgroundText }}
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-zinc-100 p-7 shadow-2xs space-y-3">
            <h2 class="text-lg font-extrabold text-zinc-900">Tujuan</h2>
            <p class="text-xs md:text-sm text-zinc-600 leading-relaxed text-justify">
              {{ goalText }}
            </p>
          </div>
        </section>

        <!-- Dokumentasi -->
        <section class="bg-white rounded-3xl border border-zinc-100 p-7 md:p-8 shadow-2xs space-y-5">
          <h2 class="text-lg font-extrabold text-zinc-900">Dokumentasi</h2>
          <div
            :class="[
              'grid gap-5',
              docBoxes.length === 1
                ? 'grid-cols-1 max-w-md mx-auto w-full'
                : docBoxes.length === 2
                  ? 'sm:grid-cols-2 max-w-3xl mx-auto w-full'
                  : 'sm:grid-cols-3',
            ]"
          >

            <template v-for="box in docBoxes" :key="box.label">
              <a
                v-if="box.file"
                :href="encodeURI(box.file)"
                :download="box.fileName || true"
                target="_blank"
                rel="noopener"
                :class="[
                  box.bg,
                  'group rounded-2xl h-48 overflow-hidden relative flex flex-col items-center justify-center p-5 text-center transition hover:ring-2 hover:ring-purple-300',
                ]"
              >
                <span class="text-xs md:text-sm font-bold text-zinc-900">
                  {{ box.label }}
                </span>
                <span
                  class="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-[11px] font-semibold text-zinc-800 shadow-2xs"
                >
                  Download Excel ↓
                </span>
              </a>

              <button
                v-else
                type="button"
                @click="box.image && (activeDoc = box)"
                :class="[
                  box.bg,
                  'group rounded-2xl h-48 overflow-hidden relative flex items-center justify-center text-left transition',
                  box.image
                    ? 'cursor-pointer hover:ring-2 hover:ring-pink-300'
                    : 'cursor-default p-4 text-center',
                ]"
              >
                <template v-if="box.image">
                  <img
                    :src="encodeURI(box.image)"
                    :alt="box.label"
                    class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3"
                  >
                    <span class="text-xs font-bold text-white block">
                      {{ box.label }}
                    </span>
                  </div>
                </template>

                <span v-else class="text-xs md:text-sm font-bold text-zinc-900">
                  {{ box.label }}
                </span>
              </button>
            </template>
          </div>
        </section>

        <!-- Hasil Proyek, Tools, Peranku -->
        <section class="grid md:grid-cols-3 gap-6">
          <div class="bg-white rounded-3xl border border-zinc-100 p-7 shadow-2xs space-y-3">
            <h2 class="text-base font-extrabold text-zinc-900">Hasil proyek</h2>
            <ul class="space-y-2 text-xs text-zinc-600 list-disc pl-4">
              <li v-for="point in outcomesList" :key="point" class="text-justify">
                {{ point }}
              </li>
            </ul>
          </div>

          <div class="bg-white rounded-3xl border border-zinc-100 p-7 shadow-2xs space-y-3">
            <h2 class="text-base font-extrabold text-zinc-900">Tools</h2>
            <p class="text-xs text-zinc-600 leading-relaxed text-justify">
              {{ toolsText }}
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-zinc-100 p-7 shadow-2xs space-y-3">
            <h2 class="text-base font-extrabold text-zinc-900">Peranku</h2>
            <p class="text-xs text-zinc-600 leading-relaxed text-justify">
              {{ roleText }}
            </p>
          </div>
        </section>

        <!-- Modal Preview Diagram -->
        <div
          v-if="activeDoc"
          @click="activeDoc = null"
          class="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            @click.stop
            class="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-xl border border-zinc-200"
          >
            <div class="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100">
              <h3 class="text-sm font-bold text-zinc-900">{{ activeDoc.label }}</h3>
              <button
                type="button"
                @click="activeDoc = null"
                class="text-xs font-bold text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                ✕ Tutup
              </button>
            </div>
            <div class="bg-zinc-50 p-4 max-h-[78vh] overflow-auto flex justify-center">
              <img
                :src="encodeURI(activeDoc.image)"
                :alt="activeDoc.label"
                class="max-w-full h-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      </template>
    </main>
  </div>
</template>
