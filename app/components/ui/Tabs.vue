<script setup>
const props = defineProps({
  modelValue: {
    type: Number,
    required: true,
  },
  tabs: {
    type: Array,
    required: true,
    // format: [{ label: "Home", icon: SomeIcon }, ...]
  },
});

const emit = defineEmits(["update:modelValue"]);

const setActive = (index) => {
  emit("update:modelValue", index);
};
</script>

<template>
  <div class="flex gap-8">
    <button
      v-for="(tab, index) in props.tabs"
      :key="index"
      @click="setActive(index)"
      class="flex items-center gap-2 text-gray-600 relative pb-1 transition-colors"
      :class="{
        'font-medium text-black': props.modelValue === index,
        'hover:text-black': props.modelValue !== index,
      }"
    >
      <!-- Icon dari parent -->
      <component v-if="tab.icon" :is="tab.icon" class="w-4 h-4" />

      <span>{{ tab.label }}</span>

      <!-- underline kalau aktif -->
      <span
        v-if="props.modelValue === index"
        class="absolute left-0 -bottom-[2px] w-full h-[2px] bg-orange-500 rounded"
      />
    </button>
  </div>
</template>
