<template>
  <div
    class="inline-flex items-center gap-1 flex-wrap p-1 bg-surface-tint rounded-full w-auto"
  >
    <div
      v-for="(category, index) in sortedCategories"
      :key="index"
      @click="$emit('update:activeCategory', category)"
      :class="[
        'py-2 px-3 rounded-full text-sm cursor-pointer transition flex gap-2 items-center capitalize',
        category === activeCategory
          ? 'bg-primary text-white border-primary'
          : 'border-[#B4C3C0] text-on-surface hover:bg-primary hover:text-white',
      ]"
    >
      <UiIcon
        :icon="MapsLocation01Icon"
        size="16"
        v-if="category === 'Itinerary'"
      />
      <UiIcon :icon="Hotel02Icon" size="16" v-if="category === 'akomodasi'" />
      <UiIcon :icon="Car01Icon" size="16" v-if="category === 'transportasi'" />
      <UiIcon :icon="Dish02Icon" size="16" v-if="category === 'makanan'" />
      <UiIcon
        :icon="FerrisWheelIcon"
        size="16"
        v-if="category === 'tempat wisata'"
      />
      {{ displayCategoryName(category) }}
    </div>
  </div>
</template>

<script setup>
import {
  MapsLocation01Icon,
  Hotel02Icon,
  Car01Icon,
  Dish02Icon,
  FerrisWheelIcon,
} from "@hugeicons/core-free-icons";
import { computed } from "vue";

const props = defineProps({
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

const displayCategoryName = (category) => {
  const map = {
    akomodasi: "Hotel",
    "tempat wisata": "Attraction",
    makanan: "Food & Drink",
    transportasi: "Transport",
    Itinerary: "Itinerary",
  };
  return map[category?.toLowerCase?.()] || category;
};

const preferredOrder = [
  "Itinerary",
  "akomodasi",
  "transportasi",
  "makanan",
  "tempat wisata",
];

const sortedCategories = computed(() => {
  const lowerCategories = props.categories.map((c) => c.toLowerCase());
  const ordered = preferredOrder.filter((c) =>
    lowerCategories.includes(c.toLowerCase())
  );

  return [...ordered];
});
</script>
