<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 flex items-center justify-center"
  >
    <!-- Overlay blur -->
    <div
      class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      @click="handleOutsideClick"
    ></div>

    <!-- Modal Content -->
    <div
      class="bg-white shadow-lg rounded-none md:rounded-[24px]"
      :class="[widthClass]"
      :data-aos="animation"
      role="dialog"
      aria-modal="true"
      :aria-label="title || 'Modal dialog'"
    >
      <!-- Header -->
      <div
        v-if="isHeader"
        class="flex justify-start md:justify-between items-center p-5 md:p-8 gap-3"
      >
        <div class="flex gap-3 items-center">
          <UiIcon
            :icon="ArrowLeft01Icon"
            size="24"
            @click="handleCloseModal"
            class="inline md:hidden"
          />
          <h3 class="text-base md:text-2xl font-semibold text-on-surface">
            {{ title }}
          </h3>
        </div>
        <button
          v-if="showCloseButton"
          class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer hidden md:inline"
          @click="handleCloseModal"
          aria-label="Close dialog"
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
          @click="handleCloseModal"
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

<script setup>
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { watch, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  showModal: {
    type: Boolean,
    required: false,
  },
  modelValue: { type: Boolean, required: false },
  title: {
    type: String,
    default: "",
  },
  isHeader: {
    type: Boolean,
    default: true,
  },
  isFooter: {
    type: Boolean,
    default: true,
  },
  showCloseButton: {
    type: Boolean,
    default: true,
  },
  widthClass: {
    type: String,
    default: "max-w-2xl",
  },
  closeOnOutsideClick: {
    type: Boolean,
    default: true,
  },
  animation: {
    type: String,
    default: "zoom-in",
  },
  autoClose: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(["closeModal", "confirm", "update:modelValue"]);

const isVisible = computed(() => {
  return props.modelValue ?? props.showModal;
});

const handleCloseModal = () => {
  emit("closeModal");
  if (props.autoClose) {
    emit("update:modelValue", false);
  }
};

const handleOutsideClick = () => {
  if (props.closeOnOutsideClick) handleCloseModal();
};

watch(
  () => props.showModal,
  (val) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = val ? "hidden" : "";
    }
  },
  { immediate: true }
);

watch(
  () => isVisible.value,
  (val) => {
    if (typeof document !== "undefined") {
      document.body.style.overflow = val ? "hidden" : "";
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = props.showModal ? "hidden" : "";
  }
});

onBeforeUnmount(() => {
  if (typeof document !== "undefined") {
    document.body.style.overflow = "";
  }
});
</script>
