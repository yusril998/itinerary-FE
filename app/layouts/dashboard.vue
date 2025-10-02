<template>
  <div class="min-h-screen bg-[#f3f4f6] text-[#111827]">
    <!-- Shell -->
    <div class="grid grid-cols-[240px_1fr]">
      <!-- Sidebar -->
      <aside class="h-screen sticky top-0 bg-white border-r">
        <!-- Logo -->
        <div class="flex items-center gap-2 px-5 h-[64px] border-b">
          <div
            class="w-8 h-8 rounded-md bg-orange-500/10 grid place-items-center"
          >
            <span class="text-orange-500 font-black">Y</span>
          </div>
          <div class="leading-tight">
            <p class="font-semibold">YourPacker</p>
            <p class="text-xs text-gray-500 -mt-0.5">Travel Planning Web</p>
          </div>
        </div>

        <!-- Nav -->
        <nav class="py-3">
          <NuxtLink
            to="/"
            class="flex items-center gap-3 px-5 h-10 text-sm hover:bg-orange-50/60"
            :class="$route.path === '/' ? 'text-orange-600' : 'text-gray-700'"
          >
            <span class="i-lucide-home w-4 h-4"></span>
            Home
          </NuxtLink>

          <NuxtLink
            to="/trips"
            class="group flex items-center gap-3 px-5 h-10 text-sm hover:bg-orange-50/60"
            :class="
              $route.path.startsWith('/trips')
                ? 'text-orange-600'
                : 'text-gray-700'
            "
          >
            <span class="i-lucide-briefcase w-4 h-4"></span>
            <span>Trip Management</span>
          </NuxtLink>

          <NuxtLink
            to="/calendar"
            class="flex items-center gap-3 px-5 h-10 text-sm text-gray-700 hover:bg-orange-50/60"
          >
            <span class="i-lucide-calendar w-4 h-4"></span>
            Calendar
          </NuxtLink>

          <NuxtLink
            to="/world-traffic"
            class="flex items-center gap-3 px-5 h-10 text-sm text-gray-700 hover:bg-orange-50/60"
          >
            <span class="i-lucide-globe w-4 h-4"></span>
            World Traffic
          </NuxtLink>
        </nav>
      </aside>

      <!-- Main -->
      <main class="min-h-screen">
        <!-- Topbar -->
        <header
          class="h-[64px] bg-white border-b flex items-center justify-end px-4"
        >
          <div class="flex items-center gap-3">
            <span class="text-sm text-gray-600 hidden sm:block"
              >Jackson Wang</span
            >
            <div
              class="w-8 h-8 rounded-full bg-orange-500/10 grid place-items-center"
            >
              <span class="i-lucide-user w-4 h-4 text-orange-600"></span>
            </div>
            <button
              class="i-lucide-chevron-down w-4 h-4 text-gray-500"
            ></button>
          </div>
        </header>

        <!-- Page content -->
        <section class="p-6">
          <slot />
        </section>
      </main>
    </div>
  </div>
</template>
