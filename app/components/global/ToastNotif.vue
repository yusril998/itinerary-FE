<script setup>
import UiToast from "../../components/ui/Toast.vue";
import { useToastStore } from "../../stores/toast";

const toastStore = useToastStore();
const props = defineProps({
  type: { type: String, default: "success" },
  message: { type: String, default: "dsf" },
  showToast: { type: Boolean, default: true },
});

const closeToast = () => {
  toastStore.handleCloseToast();
};
</script>

<template>
  <div
    v-if="showToast"
    style="z-index: 99999"
    data-aos="fade-up"
    class="fixed flex justify-end md:w-1/2 lg:w-1/3 top-24 right-10"
  >
    <UiToast
      :toast-type="type"
      key=""
      :text="message"
      @closeToast="closeToast"
    />
  </div>
</template>
