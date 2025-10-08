<script setup>
import { AlertCircleIcon, Cancel01Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  text: {
    type: String,
    default: "text",
  },
  toastType: {
    type: String,
    default: "danger",
    validator: (val) => ["danger", "info", "success", "warning"].includes(val),
  },
});

const emit = defineEmits(["closeToast"]);

const baseClass =
  "py-2 px-3 rounded-lg flex items-center justify-between min-w-[338px] border";

const typeClasses = {
  danger: "border-danger bg-danger-surface text-danger",
  info: "border-info bg-info-surface text-info",
  success: "border-success bg-success-surface text-success",
  warning: "border-warning bg-warning-surface text-warning",
};
</script>

<template>
  <div :class="[baseClass, typeClasses[props.toastType]]">
    <div class="flex items-center gap-2">
      <UiIcon :icon="AlertCircleIcon" size="20" />
      <h1 class="text-xs">{{ props.text }}</h1>
    </div>
    <!-- <UiIcon
      @click="emit('closeToast')"
      class="cursor-pointer"
      :icon="Cancel01Icon"
      size="20"
    /> -->
  </div>
</template>
