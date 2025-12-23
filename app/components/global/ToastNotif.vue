<script setup>
import UiToast from "@/components/ui/Toast.vue";
import { useToastStore } from "@/stores/toast";

const toastStore = useToastStore();

const closeToast = () => {
  toastStore.handleCloseToast();
};
</script>

<template>
  <div
    v-if="toastStore.showToast"
    style="z-index: 99999"
    class="fixed flex justify-end md:w-1/2 lg:w-1/3 top-24 right-10"
  >
    <UiToast
      :toast-type="toastStore.type"
      :text="toastStore.message"
      @closeToast="closeToast"
    />
  </div>
</template>
