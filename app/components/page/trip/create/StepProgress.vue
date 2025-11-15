<template>
  <div class="px-5 md:px-8 pb-6 sm:pb-8 h-1 w-full flex gap-1">
    <div
      v-for="n in total"
      :key="n"
      class="h-[4px] w-1/3 rounded-full"
      :class="step >= n ? 'bg-on-surface' : 'bg-outline'"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  step: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    default: 3,
  },
});
</script>
