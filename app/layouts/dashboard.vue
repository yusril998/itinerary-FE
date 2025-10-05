<template>
  <div class="flex h-screen bg-surface-tint">
    <!-- Sidebar -->
    <LayoutSidebar />

    <!-- Main content -->
    <div class="flex-1 flex flex-col">
      <!-- Header -->

      <LayoutHeader />
      <!-- Page slot -->
      <main class="p-7 overflow-y-auto flex-1 flex flex-col">
        <slot />
      </main>
    </div>
  </div>
</template>
