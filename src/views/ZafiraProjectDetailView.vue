<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const project = ref(null)
const activeDoc = ref(null)

const ZAFIRA_PROJECTS = {
  '1': {
    id: 1,
    category: 'Deploy',
    title: 'Mendeploy website memoo',
    desc: 'Website Memoо dikembangkan sebagai platform digital untuk membantu mahasiswa mencatat dan mengelola materi perkuliahan secara lebih praktis. Proyek ini mencakup pengembangan antarmuka, fitur login, serta proses deployment website menggunakan Microsoft Azure agar dapat diakses secara online.',
    tech: ['Microsoft Azure', 'Visual Studio Code', 'Web Development', 'Deployment'],
    background:
      'Memoо merupakan website yang dikembangkan sebagai media untuk membantu mahasiswa menyimpan dan mengelola catatan kuliah secara digital. Website ini dibuat agar pencatatan materi dapat dilakukan dengan lebih praktis dan terorganisasi.',
    goal:
      'Mengembangkan dan menerapkan website Memoо agar dapat diakses secara online melalui proses deployment menggunakan Microsoft Azure.',
    outcomes: [
      'Website Memoо berhasil dikembangkan dengan tampilan antarmuka yang sederhana dan mudah digunakan.',
      'Website menyediakan halaman login sebagai akses masuk pengguna.',
      'Website berhasil dipersiapkan untuk deployment menggunakan layanan Microsoft Azure.',
    ],
    toolsDesc: 'Microsoft Azure, Visual Studio Code, dan Web Browser .',
    role:
      'Berperan dalam proses deployment website Memoо menggunakan Microsoft Azure, mulai dari persiapan hingga memastikan website dapat diakses melalui browser.',
    doc: {
      label: 'Dokumentasi Deploy Website Memoo',
      bg: 'bg-[#FEF9C3]',
      image: '/diagrams/memoo/memoo.jpeg',
    },
  },
  '2': {
    id: 2,
    category: 'UI/UX & Web Development',
    title: 'Perancangan Website BookMyspace',
    desc: 'Merancang UI/UX dan mengembangkan website BookMySpace untuk memudahkan pengguna mencari serta memesan ruang kerja secara online.',
    tech: ['Figma', 'Laravel', 'HTML', 'CSS', 'Prototyping'],
    background:
      'BookMySpace merupakan website yang dikembangkan untuk memudahkan pengguna dalam mencari dan melakukan pemesanan ruang kerja secara online. Website ini hadir sebagai solusi agar proses pemesanan ruang kerja dapat dilakukan dengan lebih praktis, cepat, dan efisien.',
    goal:
      'Mengembangkan website pemesanan ruang kerja online yang memudahkan pengguna dalam melihat informasi dan melakukan pemesanan ruang sesuai kebutuhan.',
    outcomes: [
      'Menghasilkan website dengan tampilan antarmuka yang sederhana dan mudah digunakan.',
      'Menyediakan fitur pendaftaran dan login pengguna sebagai akses ke dalam website.',
      'Menyediakan media pemesanan ruang kerja secara online dengan navigasi yang memudahkan pengguna.',
    ],
    toolsDesc: 'Laravel , HTML dan CSS, Figma.',
    role:
      'Berperan sebagai UI/UX Designer dan Front-End Developer, dengan tanggung jawab merancang tampilan antarmuka menggunakan Figma serta mengimplementasikan desain ke dalam website menggunakan Laravel, HTML, dan CSS.',
    doc: {
      label: 'Dokumentasi Perancangan Website BookMyspace',
      bg: 'bg-[#FFEDD5]',
      image: '/diagrams/BookMyspace/Perancangan Webiste BookMyspace.jpeg',
    },
  },
  '3': {
    id: 3,
    category: 'UI/UX Design',
    title: 'Redisign Website Ekraf Hub',
    desc: 'Melakukan redesign website Ekraf Hub untuk menciptakan tampilan yang lebih modern, terstruktur, dan mudah digunakan.',
    tech: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping'],
    background:
      'Website hub.ekraf.go.id merupakan salah satu platform digital yang digunakan untuk menyediakan informasi terkait ekonomi kreatif. Redesign dilakukan sebagai upaya memperbarui tampilan website agar lebih menarik, terstruktur, dan mudah digunakan oleh pengunjung.',
    goal:
      'Memperbarui desain antarmuka website agar informasi dapat ditampilkan dengan lebih jelas serta memberikan pengalaman penggunaan yang lebih baik.',
    outcomes: [
      'Menghasilkan rancangan tampilan website dengan desain yang lebih modern dan terstruktur.',
      'Memperbaiki tata letak serta penyajian informasi agar lebih mudah dipahami oleh pengguna.',
      'Menghasilkan rancangan antarmuka yang lebih konsisten dan responsif untuk berbagai ukuran perangkat.',
    ],
    toolsDesc: 'Figma, Web Browser.',
    role:
      'Berperan dalam proses redesign website, mulai dari mengamati tampilan website sebelumnya, menyusun rancangan antarmuka, hingga membuat desain baru menggunakan Figma.',
    doc: {
      label: 'Dokumentasi Redisign Website Ekraf Hub',
      bg: 'bg-[#FEF3C7]',
      image: '/diagrams/Ekraf Hub/Redisign Website Ekraf Hub.jpeg',
    },
  },
}

const loadDetail = () => {
  activeDoc.value = null
  const idKey = String(route.params.id || '1')
  project.value = ZAFIRA_PROJECTS[idKey] || ZAFIRA_PROJECTS['1']
}

onMounted(loadDetail)
watch(() => route.params.id, loadDetail)

const docBox = computed(() => project.value?.doc || null)
</script>

<template>
  <div class="min-h-screen w-full bg-[#FFFDF7] text-zinc-900 pt-16">
    <main v-if="project" class="max-w-5xl mx-auto px-6 py-10 md:py-12 space-y-7">
      <div>
        <RouterLink
          to="/ruang-ide/zafira"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FEF3C7] hover:bg-[#FDE68A] text-xs font-semibold text-[#B45309] transition"
        >
          <span>←</span> Kembali ke Ruang Ide Zafira
        </RouterLink>
      </div>

      <section
        class="rounded-[2rem] bg-gradient-to-br from-[#FEF9C3] via-[#FFFBEB] to-[#FFEDD5] border border-amber-200/70 p-8 md:p-11 space-y-5 shadow-2xs"
      >
        <p class="text-[11px] font-bold tracking-widest uppercase text-amber-800/80">
          {{ project.category }} · {{ project.tech.join(', ') }}
        </p>

        <h1 class="text-2xl md:text-4xl font-extrabold text-zinc-900 leading-tight">
          {{ project.title }}
        </h1>

        <p class="text-sm text-zinc-700 leading-relaxed max-w-3xl text-justify">
          {{ project.desc }}
        </p>

        <div class="flex flex-wrap gap-2.5 pt-1">
          <span
            v-for="tag in project.tech"
            :key="tag"
            class="px-4 py-1.5 rounded-full bg-white text-xs font-semibold text-amber-900 border border-amber-200/80 shadow-2xs"
          >
            {{ tag }}
          </span>
        </div>
      </section>

      <section class="grid md:grid-cols-2 gap-6">
        <div class="bg-white rounded-3xl border border-amber-100 p-7 shadow-2xs space-y-3">
          <h2 class="text-lg font-extrabold text-zinc-900">Latar belakang</h2>
          <p class="text-xs md:text-sm text-zinc-600 leading-relaxed text-justify">
            {{ project.background }}
          </p>
        </div>

        <div class="bg-white rounded-3xl border border-amber-100 p-7 shadow-2xs space-y-3">
          <h2 class="text-lg font-extrabold text-zinc-900">Tujuan</h2>
          <p class="text-xs md:text-sm text-zinc-600 leading-relaxed text-justify">
            {{ project.goal }}
          </p>
        </div>
      </section>

      <section class="bg-white rounded-3xl border border-amber-100 p-7 md:p-8 shadow-2xs space-y-5">
        <h2 class="text-lg font-extrabold text-zinc-900">Dokumentasi</h2>
        <div v-if="docBox" class="max-w-lg mx-auto w-full">
          <button
            type="button"
            @click="docBox.image && (activeDoc = docBox)"
            :class="[
              docBox.bg,
              'w-full group rounded-2xl h-56 overflow-hidden relative flex items-center justify-center transition',
              docBox.image
                ? 'cursor-pointer hover:ring-2 hover:ring-amber-400'
                : 'cursor-default p-6 text-center',
            ]"
          >
            <template v-if="docBox.image">
              <img
                :src="encodeURI(docBox.image)"
                :alt="docBox.label"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3.5 text-left"
              >
                <span class="text-xs font-bold text-white block">{{ docBox.label }}</span>
              </div>
            </template>
            <span v-else class="text-sm font-bold text-zinc-900">{{ docBox.label }}</span>
          </button>
        </div>
      </section>

      <section class="grid md:grid-cols-3 gap-6">
        <div class="bg-white rounded-3xl border border-amber-100 p-7 shadow-2xs space-y-3">
          <h2 class="text-base font-extrabold text-zinc-900">Hasil proyek</h2>
          <ul class="space-y-2 text-xs text-zinc-600 list-disc pl-4">
            <li v-for="point in project.outcomes" :key="point" class="text-justify">
              {{ point }}
            </li>
          </ul>
        </div>

        <div class="bg-white rounded-3xl border border-amber-100 p-7 shadow-2xs space-y-3">
          <h2 class="text-base font-extrabold text-zinc-900">Tools</h2>
          <p class="text-xs text-zinc-600 leading-relaxed text-justify">
            {{ project.toolsDesc }}
          </p>
        </div>

        <div class="bg-white rounded-3xl border border-amber-100 p-7 shadow-2xs space-y-3">
          <h2 class="text-base font-extrabold text-zinc-900">Peranku</h2>
          <p class="text-xs text-zinc-600 leading-relaxed text-justify">
            {{ project.role }}
          </p>
        </div>
      </section>

      <div
        v-if="activeDoc"
        @click="activeDoc = null"
        class="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <div
          @click.stop
          class="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-xl border border-amber-200"
        >
          <div class="flex items-center justify-between px-5 py-3.5 border-b border-amber-100">
            <h3 class="text-sm font-bold text-zinc-900">{{ activeDoc.label }}</h3>
            <button
              type="button"
              @click="activeDoc = null"
              class="text-xs font-bold text-zinc-500 hover:text-zinc-900 cursor-pointer"
            >
              ✕ Tutup
            </button>
          </div>
          <div class="bg-amber-50/40 p-4 max-h-[78vh] overflow-auto flex justify-center">
            <img
              :src="encodeURI(activeDoc.image)"
              :alt="activeDoc.label"
              class="max-w-full h-auto rounded-xl object-contain"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
