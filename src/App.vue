<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/navbar.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-zinc-900">
    <Navbar />
    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>