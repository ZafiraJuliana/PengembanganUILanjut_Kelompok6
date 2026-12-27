<script setup>
import { ref } from 'vue'
import teamHeroImg from '../assets/team-hero.jpeg'
import zafiraImg from '../assets/zafira.jpeg'
import ruthImg from '../assets/ruth.jpeg'
import natasyaImg from '../assets/natasya.jpeg'

const projects = ref([
  {
    id: 1,
    category: 'UI/UX DESIGN',
    bgClass: 'bg-[#F3EFFE]',
    dotClass: 'bg-[#C4B5FD]',
    miniTag: 'UI/UX & Research',
    miniTitle: 'A big possibilities.',
    title: 'Ruang Ide Zafira',
    desc: 'Merancang antarmuka human-centered dari riset user hingga prototipe interaktif.',
    tech: 'Interactive Prototype',
  },
  {
    id: 2,
    category: 'WEB DEVELOPMENT',
    bgClass: 'bg-[#E6F7FF]',
    dotClass: 'bg-[#38BDF8]',
    miniTag: 'Frontend & Architecture',
    miniTitle: 'Responsive web stack.',
    title: 'Ruang Ide Ruth',
    desc: 'Arsitektur frontend modern, modular component library, dan performa web responsif.',
    tech: 'Vue.js & Tailwind',
  },
  {
    id: 3,
    category: 'INFORMATION SYSTEM',
    bgClass: 'bg-[#FEF9E7]',
    dotClass: 'bg-[#FACC15]',
    miniTag: 'System Analysis',
    miniTitle: 'Structural blueprint.',
    title: 'Ruang Ide Natasya',
    desc: 'Perancangan sistem informasi terintegrasi, pemodelan proses bisnis, dan database.',
    tech: 'BPMN & ERD Model',
  },
])

const teamMembers = ref([
  {
    name: 'Zafira Juliana',
    roleTag: 'UI / UX DESIGNER',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: zafiraImg,
    bio: 'Fokus pada UI/UX Design, riset pengguna, serta desain antarmuka yang intuitif dan menawan.',
    skills: ['Figma', 'Design System', 'Wireframing'],
  },
  {
    name: 'Ruth Chaterine Anastasya Lumbantobing',
    roleTag: 'FRONTEND DEVELOPER',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: ruthImg,
    bio: 'Fokus pada Web & Frontend Development, menerjemahkan desain menjadi aplikasi yang responsif.',
    skills: ['Vue.js', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    name: 'Natasya Eka Putri',
    roleTag: 'SYSTEM ANALYST',
    roleSub: 'Mahasiswa Sistem Informasi',
    image: natasyaImg,
    bio: 'Fokus pada Analisis Sistem Informasi, perancangan basis data, dan pemodelan alur proses bisnis.',
    skills: ['System Analysis', 'Database', 'User Flow'],
  },
])
</script>

<template>
  <div class="w-full">
    <!-- 1. HERO SECTION -->
    <section class="bg-gradient-to-br from-[#F7F4FF] via-[#FAF9FE] to-[#F3EEFF] py-16 md:py-24 px-6">
      <div class="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div class="md:col-span-6 space-y-6">
          <div class="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-brand-purple">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-purple"></span>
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
              href="#team"
              class="px-6 py-2.5 rounded-full bg-white hover:bg-zinc-50 text-zinc-700 border border-zinc-200 text-xs font-semibold transition"
            >
              Kenali tim kami
            </a>
          </div>

          <p class="text-[11px] font-medium text-zinc-400 pt-6">
            Telkom University • Sistem Informasi
          </p>
        </div>

        <div class="md:col-span-6 flex justify-center md:justify-end">
          <div class="relative w-full max-w-md bg-white/80 backdrop-blur p-4 rounded-3xl shadow-sm border border-purple-100/70">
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
            <a href="#" class="font-semibold text-zinc-700 hover:text-brand-purple transition">
              Explore →
            </a>
          </div>
        </article>
      </div>
    </section>

    <!-- 3. ABOUT BRIEF -->
    <section id="about" class="bg-[#F4F3F8] py-20 px-6">
      <div class="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div class="md:col-span-6">
          <div class="bg-white p-3 rounded-3xl shadow-sm border border-zinc-100 max-w-md">
            <img
              :src="teamHeroImg"
              alt="About our team"
              class="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>

        <div class="md:col-span-6 space-y-5">
          <p class="text-[10px] font-bold tracking-widest uppercase text-brand-purple">
            A Team, Not Just Classmates
          </p>
          <h2 class="text-2xl md:text-4xl font-extrabold text-zinc-900 leading-tight">
            Berbeda karakter. <br />Saling melengkapi.
          </h2>
          <p class="text-sm text-zinc-500 leading-relaxed max-w-md">
            Portofolio ini adalah ruang kecil kami untuk memperkenalkan diri, berbagi proses belajar, dan mendokumentasikan karya kami bersama.
          </p>

          <div class="flex flex-wrap gap-2 pt-2">
            <span class="px-3 py-1 rounded-full bg-white border border-zinc-200 text-[11px] font-medium text-zinc-600">
              Fokus & Relevan
            </span>
            <span class="px-3 py-1 rounded-full bg-white border border-zinc-200 text-[11px] font-medium text-zinc-600">
              Kolaboratif
            </span>
            <span class="px-3 py-1 rounded-full bg-white border border-zinc-200 text-[11px] font-medium text-zinc-600">
              Berbasis Riset
            </span>
          </div>

          <div class="pt-2">
            <a
              href="#team"
              class="inline-block px-5 py-2.5 rounded-full bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 text-xs font-semibold shadow-sm transition"
            >
              Cerita di balik tim kami
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. TEAM MEMBERS -->
    <section id="team" class="py-20 px-6 max-w-6xl mx-auto">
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
    <section id="contact" class="bg-[#F4F3F8] py-20 px-6 text-center">
      <div class="max-w-xl mx-auto space-y-4">
        <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400">
          Kolaborasi & Diskusi
        </p>
        <h2 class="text-2xl md:text-3xl font-extrabold text-zinc-900">
          Punya ide untuk dibicarakan?
        </h2>
        <p class="text-xs md:text-sm text-zinc-500 leading-relaxed">
          Kami senang mendengar cerita dan gagasan baru dari Anda. Mari berdiskusi santai tentang proyek berikutnya!
        </p>
        <div class="pt-3">
          <a
            href="mailto:halo@threeminds.id"
            class="inline-block px-7 py-2.5 rounded-full bg-brand-purple hover:bg-brand-purple-dark text-white text-xs font-semibold shadow-sm transition"
          >
            Hubungi kami
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
