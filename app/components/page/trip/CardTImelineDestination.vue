<template>
  <div
    v-if="type === 'hotel'"
    class="p-5 w-full border rounded-3xl border-outline flex items-center justify-between"
  >
    <div class="flex items-center gap-2">
      <UiIcon :icon="BedDoubleIcon" size="20" />
      <div class="heading-xs font-bold">{{ text }}</div>
    </div>
    <DropdownFlowbite />
  </div>
  <div
    v-else
    class="p-5 border border-outline rounded-3xl flex justify-between items-start"
  >
    <div class="flex items-center gap-5">
      <div class="size-[103px] bg-on-surface-variant rounded-[20px]"></div>
      <div class="">
        <div class="flex items-center gap-1 mb-2">
          <UiIcon :icon="Beach02Icon" size="20" />
          <h1 class="headline-s font-bold">Kuta Beach</h1>
        </div>
        <div class="flex items-center gap-3 mb-5">
          <div class="flex items-center gap-1">
            <UiIcon :icon="Clock01Icon" size="20" />
            <span class="text-on-surface-variant text-m-regular"
              >Arrival 12:00 PM (1 night)</span
            >
          </div>
          <div class="h-2 w-1 bg-outline"></div>
          <div class="flex items-center gap-1">
            <UiIcon :icon="Delete01Icon" size="20" />
            <span class="text-on-surface-variant text-m-regular"
              >Rp500.000</span
            >
          </div>
        </div>
        <div class="flex items-center gap-5">
          <div class="flex items-center gap-1 text-primary">
            <UiIcon :icon="Edit02Icon" size="20" />
            <h1 class="text-s-regular font-bold">Edit</h1>
          </div>
          <div class="flex items-center gap-1 text-danger">
            <UiIcon :icon="Delete01Icon" size="20" />
            <h1 class="text-s-regular font-bold">Delete</h1>
          </div>
        </div>
      </div>
    </div>
    <DropdownFlowbite />
  </div>
</template>
<script setup>
import {
  BedDoubleIcon,
  Beach02Icon,
  Clock01Icon,
  Money02Icon,
  Edit02Icon,
  Delete01Icon,
} from "@hugeicons/core-free-icons";
import DropdownFlowbite from "../../ui/DropdownFlowbite.vue";
defineProps({
  text: { type: String, default: "Checking outt of Mercure Kuta Bali" },
  type: {
    default: "hotel",
  },
});
</script>
<style lang="scss" scoped></style>
