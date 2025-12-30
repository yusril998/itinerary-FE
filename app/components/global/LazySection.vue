<template>
  <ClientOnly>
    <div
      v-intersection-observer="[onIntersect, { threshold: 0.2 }]"
      :style="{ minHeight }"
    >
      <slot v-if="isVisible" />
    </div>
  </ClientOnly>
</template>

<script setup>
import { ref } from "vue";
import { vIntersectionObserver } from "@vueuse/components";

defineProps({
  minHeight: {
    type: String,
    default: "300px",
  },
});

const isVisible = ref(false);
let hasScrolled = false;

if (process.client) {
  window.addEventListener(
    "scroll",
    () => {
      hasScrolled = true;
    },
    { once: true }
  );
}

const onIntersect = ([{ isIntersecting }]) => {
  if (isIntersecting && hasScrolled) {
    isVisible.value = true;
  }
};
</script>
