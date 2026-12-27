<script setup>
import { ref } from 'vue'
import {
  Database,
  Code2,
  GitBranch,
  LayoutDashboard,
  Cpu,
  Workflow,
  Globe,
  Server,
} from 'lucide-vue-next'
// Data & posisi awal bubble (dalam persen supaya tetap responsif)
const bubbles = ref([
  { id: 1, icon: Database, x: 6, y: 12, colorClass: 'bg-white/75 border-purple-200/60 text-purple-400/80 rounded-2xl p-3', anim: 'animate-float-slow' },
  { id: 2, icon: Code2, x: 12, y: 78, colorClass: 'bg-pink-50/80 border-pink-200/60 text-pink-400/80 rounded-full p-2.5', anim: 'animate-float-delayed' },
  { id: 3, icon: Workflow, x: 42, y: 10, colorClass: 'bg-sky-50/80 border-sky-200/60 text-sky-400/80 rounded-xl p-2.5', anim: 'animate-float-medium' },
  { id: 4, icon: GitBranch, x: 46, y: 76, colorClass: 'bg-white/75 border-purple-100/70 text-purple-400/75 rounded-full p-2', anim: 'animate-float-slow' },
  { id: 5, icon: LayoutDashboard, x: 90, y: 14, colorClass: 'bg-white/75 border-pink-200/60 text-pink-400/80 rounded-full p-3', anim: 'animate-float-delayed' },
  { id: 6, icon: Cpu, x: 93, y: 52, colorClass: 'bg-purple-50/80 border-purple-200/60 text-purple-400/75 rounded-2xl p-2.5', anim: 'animate-float-medium' },
  { id: 7, icon: Globe, x: 80, y: 82, colorClass: 'bg-sky-50/75 border-sky-200/60 text-sky-400/75 rounded-xl p-2.5', anim: 'animate-float-slow' },
  { id: 8, icon: Server, x: 3, y: 45, colorClass: 'bg-white/70 border-zinc-200/60 text-zinc-400/70 rounded-full p-2', anim: 'animate-float-medium' },
])

// State untuk drag & drop
const heroRef = ref(null)
const draggingBubble = ref(null)

const startDrag = (bubble, event) => {
  draggingBubble.value = bubble
  event.target.setPointerCapture(event.pointerId)
}

const onDrag = (event) => {
  if (!draggingBubble.value || !heroRef.value) return
  const rect = heroRef.value.getBoundingClientRect()
  const newX = ((event.clientX - rect.left) / rect.width) * 100
  const newY = ((event.clientY - rect.top) / rect.height) * 100

  // Batasi agar bubble tidak keluar dari area Hero Section
  draggingBubble.value.x = Math.min(Math.max(newX, 2), 96)
  draggingBubble.value.y = Math.min(Math.max(newY, 4), 92)
}

const stopDrag = () => {
  draggingBubble.value = null
}
import teamHeroImg from '../assets/team-hero.jpeg'
import zafiraImg from '../assets/zafira.jpeg'
import ruthImg from '../assets/ruth.jpeg'
import natasyaImg from '../assets/natasya.jpeg'

const projects = ref([
  {
    id: 1,
    category: 'INFORMATION SYSTEM MAJOR',
    bgClass: 'bg-[#F3EFFE]',
    dotClass: 'bg-[#C4B5FD]',
    miniTag: 'UI/UX & Research',
    miniTitle: 'A big possibilities.',
    title: 'Ruang Ide Zafira',
    desc: 'Mahasiswa Sistem Informasi yang tertarik mengubah kebutuhan dan proses bisnis menjadi rancangan sistem, desain UI/UX, dan website.',
    tech: 'BPMN · Figma · UML · Website',
    route: '/ruang-ide/zafira',
  },
  {
    id: 2,
    category: 'INFORMATION SYSTEM MAJOR',
    bgClass: 'bg-[#E6F7FF]',
    dotClass: 'bg-[#38BDF8]',
    miniTag: 'Frontend & Architecture',
    miniTitle: 'Responsive web stack.',
    title: 'Ruang Ide Ruth',
    desc: 'Mahasiswa Sistem Informasi yang senang merancang tampilan yang rapi, nyaman, dan mudah digunakan, berangkat dari kebutuhan penggunanya.',
    tech: 'UML · BPMN · Figma',
    route: '/ruang-ide/ruth',
  },
  {
    id: 3,
    category: 'INFORMATION SYSTEM MAJOR',
    bgClass: 'bg-[#FCE7F3]',
    dotClass: 'bg-[#F472B6]',
    miniTag: 'System Analysis',
    miniTitle: 'Structural blueprint.',
    title: 'Ruang Ide Natasya',
    desc: 'Mahasiswa Sistem Informasi yang senang merancang solusi digital, dari arsitektur enterprise dan audit TI sampai UI/UX dan website.',
    tech: 'BPMN · Figma · Analisis Kebutuhan ·Website',
    route: '/ruang-ide/natasya',
  },
])

const teamMembers = ref([
  {
    name: 'Zafira Juliana',
    roleTag: 'SYSTEM ANALYST',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: zafiraImg,
    bio: 'Mahasiswa Sistem Informasi yang tertarik mengubah kebutuhan dan proses bisnis menjadi rancangan sistem, desain UI/UX, dan website.',
    skills: ['UI/UX Design', 'Prototyping', 'UML'],
  },
  {
    name: 'Ruth Chaterine Anastasya Lumbantobing',
    roleTag: 'UI/UX DESIGNER',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: ruthImg,
    bio: 'Mahasiswa Sistem Informasi yang senang merancang tampilan yang rapi, nyaman, dan mudah digunakan, berangkat dari kebutuhan penggunanya.',
    skills: ['Figma', 'User Research', 'Wireframing'],
  },
  {
    name: 'Natasya Eka Putri',
    roleTag: 'IT AUDITOR',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: natasyaImg,
    bio: 'Mahasiswa Sistem Informasi yang senang merancang solusi digital, dari arsitektur enterprise dan audit TI sampai UI/UX dan website.',
    skills: ['Enterprise Architecture', 'IT Audit', 'Figma'],
  },
])
</script>

<template>
  <div class="w-full">
    <!-- 1. HERO SECTION (Lebih Kreatif dengan Blobs & Dot Pattern) -->

        <!-- 1. HERO SECTION (Lebih Kreatif dengan Blobs & Dot Pattern) -->
    <section
      ref="heroRef"
      @pointermove="onDrag"
      @pointerup="stopDrag"
      @pointerleave="stopDrag"
      class="relative overflow-hidden bg-gradient-to-br from-[#F7F4FF] via-[#FFF5FA] to-[#F3EEFF] py-16 md:py-24 px-6"
    >
      <!-- Dekorasi Dot Pattern -->
      <div class="absolute inset-0 bg-dot-pattern opacity-70 pointer-events-none"></div>

      <!-- Dekorasi Glowing Blobs (Ungu & Baby Pink Pastel) -->
      <div class="absolute -top-24 -left-24 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-sky-200/20 rounded-full blur-3xl pointer-events-none"></div>

       <!-- Dekorasi Floating Bubbles Interaktif (Bisa Digeser Kursor) -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none z-20">
        <div
          v-for="bubble in bubbles"
          :key="bubble.id"
          @pointerdown.stop="startDrag(bubble, $event)"
          :style="{
            left: bubble.x + '%',
            top: bubble.y + '%',
            transform: 'translate(-50%, -50%)',
          }"
          :class="[
            bubble.colorClass,
            draggingBubble?.id === bubble.id ? 'scale-110 shadow-md cursor-grabbing z-30' : `${bubble.anim} cursor-grab hover:scale-105`,
            'absolute pointer-events-auto border shadow-sm backdrop-blur-xs select-none touch-none transition-shadow'
          ]"
          title="Geser saya!"
        >
          <component :is="bubble.icon" class="w-4 h-4 md:w-5 md:h-5 pointer-events-none" />
        </div>
      </div>


      <div class="relative z-10 max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <!-- Left Copy -->
        <div class="md:col-span-6 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur border border-purple-100 shadow-sm text-[10px] font-bold tracking-widest uppercase text-brand-purple">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-purple animate-pulse"></span>
            A Little Project by 3 Mahasiswa Sistem Informasi
          </div>

          <h1 class="text-4xl md:text-6xl font-extrabold leading-[1.08] tracking-tight text-zinc-900">
            THREE MINDS, <br />
            <span class="text-brand-purple">ONE VISION.</span>
          </h1>

          <p class="text-sm md:text-base text-zinc-500 max-w-md leading-relaxed">
            Tiga perspektif, satu ruang untuk berkarya. Kenalan dengan kami, mahasiswa Sistem Informasi yang tumbuh bersama lewat ide dan kolaborasi.
          </p>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              class="px-6 py-2.5 rounded-full bg-brand-purple hover:bg-brand-purple-dark text-white text-xs font-semibold shadow-sm transition"
            >
              Jelajahi proyek
            </a>
            <a
              href="#about"
              class="px-6 py-2.5 rounded-full bg-white/90 hover:bg-white text-zinc-700 border border-zinc-200 text-xs font-semibold transition"
            >
              Kenali tim kami
            </a>
          </div>

          <p class="text-[11px] font-medium text-zinc-400 pt-6">
            Telkom University • Sistem Informasi
          </p>
        </div>

        <!-- Right Illustration Card -->
        <div class="md:col-span-6 flex justify-center md:justify-end">
          <div class="relative w-full max-w-md bg-white/85 backdrop-blur-md p-4 rounded-3xl shadow-md border border-white/80">
            <!-- Badge kecil di pojok atas -->
            <div class="hidden sm:flex items-center gap-1.5 absolute -top-3 -right-3 bg-white px-3 py-1 rounded-full shadow-sm border border-pink-100 text-[10px] font-semibold text-pink-500">
              <span>✨</span> Team Portfolio
            </div>

            <img
              :src="teamHeroImg"
              alt="Three Minds One Vision Team"
              class="w-full h-auto rounded-2xl object-cover"
            />
            <div class="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-4 py-1.5 rounded-full shadow-md border border-zinc-100 text-[11px] font-medium text-zinc-600">
              “Tiga karakter berbeda, satu visi yang sama.”
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- 2. PROJECT HIGHLIGHTS -->
    <section id="projects" class="py-20 px-6 max-w-6xl mx-auto">
      <div class="flex items-end justify-between mb-10">
        <div>
          <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">
            Our Little Collection
          </p>
          <h2 class="text-2xl md:text-3xl font-extrabold text-zinc-900">
            Ide yang jadi cerita.
          </h2>
        </div>
        <a href="#projects" class="text-xs font-semibold text-brand-purple hover:underline">
          Lihat semua proyek
        </a>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <article
          v-for="item in projects"
          :key="item.id"
          class="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition p-4 flex flex-col justify-between"
        >
          <div>
            <div :class="[item.bgClass, 'rounded-xl p-5 h-40 flex flex-col justify-between mb-5 relative overflow-hidden']">
              <div class="flex items-center justify-between">
                <span class="text-[9px] font-bold tracking-wider uppercase text-zinc-500">
                  {{ item.category }}
                </span>
                <span :class="[item.dotClass, 'w-2 h-2 rounded-full']"></span>
              </div>
              <div>
                <p class="text-[10px] text-zinc-500 mb-0.5">{{ item.miniTag }}</p>
                <p class="text-sm font-bold text-zinc-900">{{ item.miniTitle }}</p>
              </div>
            </div>

            <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">
              {{ item.category }}
            </p>
            <h3 class="text-base font-bold text-zinc-900 mb-2">{{ item.title }}</h3>
            <p class="text-xs text-zinc-500 leading-relaxed mb-6">
              {{ item.desc }}
            </p>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-zinc-100 text-[11px]">
            <span class="text-zinc-400 font-medium">{{ item.tech }}</span>
                        <router-link
              :to="item.route || '#'"
              class="font-semibold text-zinc-700 hover:text-brand-purple transition"
            >
              Explore →
            </router-link>
          </div>
        </article>
      </div>
    </section>

    <!-- 4. TEAM MEMBERS -->
    <section id="about" class="scroll-mt-20 py-20 px-6 max-w-6xl mx-auto">
      <div class="flex items-end justify-between mb-10">
        <div>
          <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">
            The People Behind The Team
          </p>
          <h2 class="text-2xl md:text-3xl font-extrabold text-zinc-900">
            Say hello to our team.
          </h2>
        </div>
        <a href="#team" class="text-xs font-semibold text-brand-purple hover:underline">
          Tentang kami selengkapnya
        </a>
      </div>

      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="member in teamMembers"
          :key="member.name"
          class="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 flex flex-col justify-between hover:shadow-md transition"
        >
          <div>
            <div class="bg-[#F8F7FC] rounded-xl overflow-hidden mb-5 aspect-square flex items-center justify-center">
              <img
                :src="member.image"
                :alt="member.name"
                class="w-full h-full object-cover"
              />
            </div>

            <p class="text-[10px] font-bold tracking-wider uppercase text-brand-purple mb-1">
              {{ member.roleTag }}
            </p>
            <h3 class="text-base font-bold text-zinc-900 leading-snug mb-1">
              {{ member.name }}
            </h3>
            <p class="text-[11px] text-zinc-400 mb-3">{{ member.roleSub }}</p>
            <p class="text-xs text-zinc-500 leading-relaxed mb-5">
              {{ member.bio }}
            </p>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-100">
            <span
              v-for="skill in member.skills"
              :key="skill"
              class="px-2.5 py-1 rounded-md bg-zinc-50 text-zinc-500 text-[10px] font-medium border border-zinc-100"
            >
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. CTA FOOTER -->
    <section id="contact" class="relative overflow-hidden bg-gradient-to-br from-[#F4F3F8] via-[#FFF5FA] to-[#F3EEFF] py-20 px-6 text-center">
      <!-- Dekorasi Dot Pattern & Blob -->
      <div class="absolute inset-0 bg-dot-pattern opacity-50 pointer-events-none"></div>
      <div class="absolute -bottom-16 left-1/2 -translate-x-1/2 w-80 h-80 bg-pink-200/35 rounded-full blur-3xl pointer-events-none"></div>

      <div class="relative z-10 max-w-xl mx-auto space-y-4">
        <p class="text-[10px] font-bold tracking-widest uppercase text-brand-purple">
          Kolaborasi & Diskusi
        </p>
        <h2 class="text-2xl md:text-3xl font-extrabold text-zinc-900">
          Punya ide untuk dibicarakan?
        </h2>
        <p class="text-xs md:text-sm text-zinc-500 leading-relaxed">
          Kami senang mendengar cerita dan gagasan baru dari Anda. Mari berdiskusi santai tentang proyek berikutnya!
        </p>

        <div class="pt-3">
          <router-link
            to="/contact"
            class="inline-block px-7 py-2.5 rounded-full bg-brand-purple hover:bg-brand-purple-dark text-white text-xs font-semibold shadow-sm transition"
          >
            Hubungi kami
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>
