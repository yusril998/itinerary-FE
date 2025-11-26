<template>
  <div class="h-screen bg-surface-tint flex flex-col md:flex-row">
    <!-- Sidebar untuk md+ -->
    <div class="hidden md:flex md:flex-col">
      <LayoutSidebar />
    </div>

    <!-- Main content -->
    <div class="flex-1 flex flex-col">
      <!-- Header -->
      <LayoutHeader />

      <!-- Page slot -->
      <main
        class="p-5 md:p-7 pt-0 md:pt-7 overflow-y-auto flex-1 flex flex-col bg-white md:bg-surface-tint"
      >
        <slot />
      </main>

      <!-- Bottom navbar untuk mobile -->
      <div class="md:hidden inline h-28"></div>
      <div class="md:hidden fixed bottom-0 left-0 right-0">
        <LayoutBottomBar />
      </div>
    </div>
  </div>

  <ToastNotif
    :message="toastStore.message"
    :type="toastStore.type"
    :showToast="toastStore.showToast"
  />
</template>
<script setup>
import { useToastStore } from "../stores/toast";
import ToastNotif from "../components/global/ToastNotif.vue";
import { onMounted } from "vue";
const toastStore = useToastStore();
onMounted(() => {
  toastStore.handleCloseToast();
});
</script>
