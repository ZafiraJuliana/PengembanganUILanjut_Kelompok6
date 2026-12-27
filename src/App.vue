<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-zinc-900">
    <header class="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-100">
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <RouterLink to="/" class="text-xs font-extrabold tracking-widest uppercase text-zinc-900">
          Team Portfolio
        </RouterLink>

        <nav class="hidden md:flex items-center gap-8 text-[11px] font-semibold tracking-wider uppercase text-zinc-500">
          <RouterLink to="/" class="text-brand-purple font-bold">Home</RouterLink>
          <a href="#about" class="hover:text-zinc-900 transition">About Team</a>
          <a href="#projects" class="hover:text-zinc-900 transition">Project</a>
          <a href="#contact" class="hover:text-zinc-900 transition">Contact</a>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>
