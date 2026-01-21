<template>
  <div
    class="h-screen bg-surface-tint flex flex-col md:flex-row hide-scrollbar"
  >
    <div class="hidden md:flex md:flex-col">
      <LazyLayoutSidebar />
    </div>

    <div class="flex-1 flex flex-col">
      <LazyLayoutHeader />

      <main
        class="p-5 md:p-7 pt-0 md:pt-7 overflow-y-auto flex-1 flex flex-col bg-white"
      >
        <slot />
      </main>

      <div class="md:hidden inline h-28 bg-white"></div>
      <div class="md:hidden fixed bottom-0 left-0 right-0">
        <LazyLayoutBottomBar />
      </div>
    </div>
  </div>

  <ClientOnly>
    <LazyToastNotif />
  </ClientOnly>
</template>
