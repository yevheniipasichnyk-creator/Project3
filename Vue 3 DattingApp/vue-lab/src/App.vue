<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="max-w-4xl mx-auto">
      <nav class="p-4 bg-gray-100 rounded-b-lg shadow-md flex gap-4">
        <RouterLink to="/" class="px-3 py-1 rounded hover:bg-gray-200">Home</RouterLink>
        <RouterLink to="/about" class="px-3 py-1 rounded hover:bg-gray-200">About</RouterLink>
        <RouterLink to="/contact" class="px-3 py-1 rounded hover:bg-gray-200">Contact</RouterLink>
        <RouterLink to="/app" class="px-3 py-1 rounded hover:bg-gray-200">Contact</RouterLink>
      </nav>
    </div>
  </header>

  <main class="max-w-4xl mx-auto mt-5 p-4">
    <RouterView />
  </main>
</template>
