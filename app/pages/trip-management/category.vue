<template>
  <div class="flex items-center gap-3 flex-wrap">
    <div
      v-for="(category, index) in categories"
      :key="index"
      @click="$emit('update:activeCategory', category)"
      :class="[
        'py-2 px-4 rounded-full border text-s-regular cursor-pointer transition',
        category === activeCategory
          ? 'bg-primary text-white border-primary'
          : 'border-[#B4C3C0] text-on-surface hover:bg-primary hover:text-white',
      ]"
    >
      {{ category }}
    </div>
  </div>
</template>

<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
  activeCategory: {
    type: String,
    required: true,
  },
});

defineEmits(["update:activeCategory"]);
</script>
