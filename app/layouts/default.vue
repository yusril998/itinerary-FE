<script setup>
import { useAuthInit } from "@/composables/useAuthInit";

useAuthInit();
</script>

<template>
  <div class="min-h-dvh flex flex-col bg-white text-neutral-900">
    <!-- Header -->
    <header class="h-14 border-b border-neutral-200 flex items-center px-4">
      <NuxtLink to="/" class="font-bold font-mons">MyApp</NuxtLink>
    </header>

    <!-- Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer
      class="h-12 border-t border-neutral-200 flex items-center justify-center text-xs text-neutral-500"
    >
      © 2025 MyApp
    </footer>
  </div>
</template>
