<template>
  <div class="-mx-5">
    <div class="overflow-x-auto scrollbar-hide w-full px-5">
      <div class="bg-surface-tint rounded-full inline-flex">
        <div class="inline-flex p-1 items-center gap-1 whitespace-nowrap">
          <div
            v-for="(category, index) in sortedCategories"
            :key="index"
            @click="$emit('update:activeCategory', category)"
            :class="[
              'py-2 px-3 rounded-full text-sm cursor-pointer transition flex gap-2 items-center capitalize whitespace-nowrap',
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
            <UiIcon :icon="Hotel02Icon" size="16" v-if="category === 'Hotel'" />
            <UiIcon
              :icon="Car01Icon"
              size="16"
              v-if="category === 'Transport'"
            />
            <UiIcon
              :icon="Dish02Icon"
              size="16"
              v-if="category === 'Food & Drink'"
            />
            <UiIcon
              :icon="FerrisWheelIcon"
              size="16"
              v-if="category === 'Attraction'"
            />
            {{ displayCategoryName(category) }}
          </div>
        </div>
      </div>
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
    Hotel: "Hotel",
  };
  return map[category] || category;
};

const preferredOrder = [
  "Itinerary",
  "Hotel",
  "Transport",
  "Food & Drink",
  "Attraction",
];

const sortedCategories = computed(() => {
  const lowerCategories = props.categories.map((c) => c.toLowerCase());
  const ordered = preferredOrder.filter((c) =>
    lowerCategories.includes(c.toLowerCase())
  );

  return [...ordered];
});
</script>
