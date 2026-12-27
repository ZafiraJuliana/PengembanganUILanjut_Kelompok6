<script setup>
import { ref } from 'vue'
import teamHeroImg from '../assets/team-hero.jpeg'

// Ganti URL GitHub & LinkedIn masing-masing di sini
const members = ref([
  {
    name: 'Zafira Juliana',
    github: 'https://github.com/username-zafira',
    linkedin: 'https://www.linkedin.com/in/zafira-juliana-368285373',
  },
  {
    name: 'Ruth Chaterine Anastasya Lumbantobing',
    github: 'https://github.com/username-ruth',
    linkedin: 'https://linkedin.com/in/username-ruth',
  },
  {
    name: 'Natasya Eka Putri',
    github: 'https://github.com/acauwwuxixi-svg',
    linkedin: 'https://www.linkedin.com/in/natasya-eka-putri-967b83390',
  },
])

// State Form
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const isSubmitting = ref(false)
const submitStatus = ref('') // 'success' | 'error' | ''
const statusMessage = ref('')

const handleSubmit = async () => {
  isSubmitting.value = true
  submitStatus.value = ''
  statusMessage.value = ''

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: 'ee892648-3a94-421f-86d5-201033c2cf86',
        name: form.value.name,
        email: form.value.email,
        subject: `[Team Portfolio] ${form.value.subject}`,
        message: form.value.message,
      }),
    })

    const result = await response.json()
    if (!result.success) {
      throw new Error(result.message || 'Gagal mengirim pesan.')
    }

    submitStatus.value = 'success'
    statusMessage.value = 'Pesan berhasil terkirim ke tim kami! Terima kasih sudah menyapa.'
    form.value = { name: '', email: '', subject: '', message: '' }
  } catch (err) {
    submitStatus.value = 'error'
    statusMessage.value = err.message || 'Oops, pesan gagal terkirim. Coba lagi ya.'
  } finally {
    isSubmitting.value = false
  }
}

</script>

<template>
  <div class="w-full min-h-screen bg-white text-zinc-900">
    <!-- 1. HERO SECTION -->
    <section class="bg-gradient-to-br from-[#F4F1FF] via-[#F7F4FF] to-[#EFEBFF] py-16 md:py-20 px-6">
      <div class="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
        <!-- Left Copy -->
        <div class="md:col-span-6 space-y-4">
          <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-500">
            LET'S CONNECT / SAY HELLO
          </p>
          <h1 class="text-4xl md:text-5xl font-extrabold leading-[1.1] tracking-tight text-zinc-900">
            Good things start <br />with a hello.
          </h1>
          <p class="text-xs md:text-sm text-zinc-500 max-w-md leading-relaxed">
            Pertanyaan, ide, atau sekadar menyapa? Kami senang mendengar ceritamu. Mari mulai percakapan kecil yang berarti.
          </p>
        </div>

        <!-- Right Image (team-hero.jpeg) -->
        <div class="md:col-span-6 flex justify-center md:justify-end">
          <div class="w-full max-w-md bg-white p-3 rounded-3xl shadow-sm border border-white">
            <img
              :src="teamHeroImg"
              alt="Team Portfolio"
              class="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- 2. CONTACT INFO & FORM -->
    <section class="py-16 md:py-20 px-6 max-w-6xl mx-auto">
      <div class="grid md:grid-cols-12 gap-12 items-start">
        <!-- Left: Mari Terhubung -->
        <div class="md:col-span-5 space-y-8">
          <div>
            <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">
              FIND OUR LITTLE CORNER
            </p>
            <h2 class="text-2xl md:text-3xl font-extrabold text-zinc-900">
              Mari terhubung.
            </h2>
          </div>

          <div class="divide-y divide-zinc-100">
            <div
              v-for="member in members"
              :key="member.name"
              class="py-5 first:pt-0 space-y-1.5"
            >
              <h3 class="text-sm font-bold text-zinc-900">{{ member.name }}</h3>
              <div class="text-xs text-zinc-500 space-y-1">
                <p>
                  GitHub:
                  <a
                    :href="member.github"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-brand-purple hover:underline font-medium"
                  >
                    {{ member.github.replace('https://', '') }}
                  </a>
                </p>
                <p>
                  LinkedIn:
                  <a
                    :href="member.linkedin"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-brand-purple hover:underline font-medium"
                  >
                    {{ member.linkedin.replace('https://', '') }}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Form Tinggalkan Pesan -->
        <div class="md:col-span-7">
          <div class="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 md:p-8">
            <p class="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-1">
              A LITTLE NOTE FOR US
            </p>
            <h2 class="text-xl md:text-2xl font-extrabold text-zinc-900 mb-1">
              Tinggalkan pesan.
            </h2>
            <p class="text-xs text-zinc-400 mb-6">
              Isi detail di bawah ini untuk menyapa tim kami.
            </p>

            <form @submit.prevent="handleSubmit" class="space-y-4">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-[11px] font-semibold text-zinc-700 mb-1.5">Nama</label>
                  <input
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="Nama kamu"
                    class="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition"
                  />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-zinc-700 mb-1.5">Email</label>
                  <input
                    v-model="form.email"
                    type="email"
                    required
                    placeholder="nama@email.com"
                    class="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition"
                  />
                </div>
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-zinc-700 mb-1.5">Subjek</label>
                <input
                  v-model="form.subject"
                  type="text"
                  required
                  placeholder="Subjek kamu"
                  class="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition"
                />
              </div>

              <div>
                <label class="block text-[11px] font-semibold text-zinc-700 mb-1.5">Pesan</label>
                <textarea
                  v-model="form.message"
                  rows="4"
                  required
                  placeholder="Ceritakan idemu di sini..."
                  class="w-full px-4 py-2.5 rounded-xl border border-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-purple/30 focus:border-brand-purple transition resize-none"
                ></textarea>
              </div>

              <div class="pt-2 flex flex-col gap-3">
                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="w-fit px-7 py-2.5 rounded-full bg-brand-purple hover:bg-brand-purple-dark disabled:opacity-60 text-white text-xs font-semibold shadow-sm transition cursor-pointer"
                >
                  {{ isSubmitting ? 'Mengirim...' : 'Kirim pesan' }}
                </button>

                <p
                  v-if="statusMessage"
                  :class="[
                    'text-xs font-medium',
                    submitStatus === 'success' ? 'text-emerald-600' : 'text-pink-600',
                  ]"
                >
                  {{ statusMessage }}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FOOTER -->
    <footer class="bg-gradient-to-r from-[#F4F3F8] via-[#F9F6FF] to-[#F4F3F8] py-8 px-6 text-center border-t border-zinc-100">
      <p class="text-[11px] font-bold text-zinc-800">
        TEAM PORTFOLIO <span class="font-normal text-zinc-500">· Zafira, Ruth & Natasya</span>
      </p>
      <p class="text-[10px] text-zinc-400 mt-1">
        A little creativity, a shared vision. © 2026
      </p>
    </footer>
  </div>
</template>