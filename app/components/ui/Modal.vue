<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 z-50 flex"
    :class="isDrawerMode ? 'items-end' : 'items-center justify-center'"
  >
    <!-- Overlay blur -->
    <div
      class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      @click="handleOutsideClick"
    ></div>

    <!-- Modal Content -->
    <div
      class="relative bg-white shadow-lg"
      :class="[
        widthClass,
        isDrawerMode ? 'w-full rounded-t-[24px]' : 'rounded-[24px]',
      ]"
      :style="drawerStyle"
      role="dialog"
      aria-modal="true"
      :aria-label="title || 'Modal dialog'"
      @touchstart="isDrawerMode && onTouchStart($event)"
      @touchmove="isDrawerMode && onTouchMove($event)"
      @touchend="isDrawerMode && onTouchEnd()"
    >
      <!-- Header -->
      <div
        v-if="isHeader"
        class="p-5"
        :class="!isDrawerMode && 'flex justify-between items-center'"
      >
        <div v-if="isDrawerMode" class="flex justify-center pb-4 w-full">
          <div class="w-12 h-1.5 rounded-full bg-outline mx-auto"></div>
        </div>
        <h3 class="text-base md:text-2xl font-semibold text-on-surface">
          {{ title }}
        </h3>
        <button
          v-if="showCloseButton && !isDrawerMode"
          class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer"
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
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";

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
  drawer: {
    type: Boolean,
    default: false,
  },
  drawerBreakpoint: {
    type: Number,
    default: 768,
  },
});

const emit = defineEmits(["closeModal", "confirm", "update:modelValue"]);

const isDragging = ref(false);
const startY = ref(0);
const translateY = ref(0);

const isMobile = ref(false);

const checkIsMobile = () => {
  if (typeof window !== "undefined") {
    isMobile.value = window.innerWidth < props.drawerBreakpoint;
  }
};

onMounted(() => {
  checkIsMobile();
  window.addEventListener("resize", checkIsMobile);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", checkIsMobile);
});

const onTouchStart = (e) => {
  isDragging.value = true;
  startY.value = e.touches[0].clientY;
};

const onTouchMove = (e) => {
  if (!isDragging.value) return;

  const currentY = e.touches[0].clientY;
  const diff = currentY - startY.value;

  if (diff > 0) {
    translateY.value = diff;
  }
};

const onTouchEnd = () => {
  isDragging.value = false;

  if (translateY.value > 120) {
    handleCloseModal();
  }

  translateY.value = 0;
};

const isDrawerMode = computed(() => {
  return props.drawer && isMobile.value;
});

const drawerStyle = computed(() => {
  if (!isDrawerMode.value) return {};

  return {
    transform: `translateY(${translateY.value}px)`,
    transition: isDragging.value ? "none" : "transform 0.25s ease",
  };
});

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
