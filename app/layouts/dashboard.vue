<!-- layouts/app.vue -->
<template>
  <div class="min-h-dvh flex bg-neutral-50 text-neutral-900">
    <!-- Sidebar kiri -->
    <aside class="w-64 border-r border-neutral-200 flex flex-col">
      <div class="p-4 font-bold text-lg font-mons">mindtrip.</div>
      <nav class="flex-1 px-4 space-y-2 text-sm">
        <NuxtLink to="/chats" class="flex items-center gap-2 hover:underline"
          >Chats</NuxtLink
        >
        <NuxtLink to="/explore" class="flex items-center gap-2 hover:underline"
          >Explore</NuxtLink
        >
        <NuxtLink to="/saved" class="flex items-center gap-2 hover:underline"
          >Saved</NuxtLink
        >
        <NuxtLink to="/trips" class="flex items-center gap-2 hover:underline"
          >Trips</NuxtLink
        >
        <NuxtLink to="/updates" class="flex items-center gap-2 hover:underline"
          >Updates</NuxtLink
        >
        <NuxtLink
          to="/inspiration"
          class="flex items-center gap-2 hover:underline"
          >Inspiration</NuxtLink
        >
        <NuxtLink to="/create" class="flex items-center gap-2 hover:underline"
          >Create</NuxtLink
        >
      </nav>
      <div class="p-4 text-xs text-neutral-500 border-t border-neutral-200">
        © 2025 Mindtrip, Inc.
      </div>
    </aside>

    <!-- Konten utama -->
    <main class="flex-1 p-6 overflow-y-auto">
      <slot />
    </main>

    <!-- Panel kanan -->
    <aside class="w-80 border-l border-neutral-200 p-4 space-y-4 bg-white">
      <slot name="right" />
    </aside>
  </div>
</template>
