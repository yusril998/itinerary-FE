<!-- components/UiIcon.vue -->
<script setup>
import { HugeiconsIcon } from "@hugeicons/vue"; // ← ini yang kurang

defineProps({
  icon: { type: Object, required: true },
  size: { type: [Number, String], default: 20 },
  classes: { type: String, default: "" },
});
</script>

<template>
  <HugeiconsIcon :icon="icon" :size="Number(size)" :class="classes" />
</template>
