<template>
  <div
    v-if="modelValue"
    class="fixed inset-0 z-50 flex items-center justify-center"
  >
    <!-- Overlay blur -->
    <div
      class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      @click="handleOutsideClick"
    ></div>

    <!-- Modal Content -->
    <div
      class="relative bg-white rounded-xl shadow-lg"
      :class="widthClass"
      :data-aos="animation"
    >
      <!-- Header -->
      <div v-if="isHeader" class="flex justify-between items-center p-4">
        <h3 class="heading-xs font-semibold text-on-surface">
          {{ title }}
        </h3>
        <button
          v-if="showCloseButton"
          class="text-[20px] leading-none text-on-surface hover:text-primary"
          @click="closeModal"
        >
          ✕
        </button>
      </div>

      <!-- Default slot (content) -->
      <slot />

      <!-- Footer -->
      <div
        v-if="isFooter"
        class="grid grid-cols-2 gap-4 border-t border-outline rounded-b-xl mx-6 py-6 bg-white"
      >
        <UiButton
          :button-type="'primary-outline'"
          text="Cancel"
          @click="closeModal"
        />
        <UiButton
          :button-type="'primary'"
          text="Button"
          @click="$emit('confirm')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch, onMounted, onBeforeUnmount } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    title?: string;
    isHeader?: boolean;
    isFooter?: boolean;
    showCloseButton?: boolean;
    widthClass?: string;
    closeOnOutsideClick?: boolean;
    animation?: string;
  }>(),
  {
    title: "",
    isHeader: true,
    isFooter: true,
    showCloseButton: true,
    widthClass: "max-w-2xl",
    closeOnOutsideClick: true,
    animation: "zoom-in",
  }
);

const emit = defineEmits<{
  (e: "update:modelValue", value: boolean): void;
  (e: "confirm"): void;
}>();

const closeModal = () => {
  emit("update:modelValue", false);
};

const handleOutsideClick = () => {
  if (props.closeOnOutsideClick) closeModal();
};

// 🚀 Disable body scroll ketika modal terbuka
watch(
  () => props.modelValue,
  (val) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = val ? "hidden" : "";
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = props.modelValue ? "hidden" : "";
  }
});

onBeforeUnmount(() => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>
