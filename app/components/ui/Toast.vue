<script setup lang="ts">
import { AlertCircleIcon, Cancel01Icon } from "@hugeicons/core-free-icons";

// 🔥 pakai withDefaults untuk kasih default value
const props = withDefaults(
  defineProps<{
    text?: string;
    toastType?: "danger" | "info" | "success" | "warning";
  }>(),
  {
    text: "text",
    toastType: "danger",
  }
);

const baseClass =
  "py-2 px-3 rounded-lg flex items-center justify-between max-w-[335px] border";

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
      <h1 class="text-xs-regular">{{ props.text }}</h1>
    </div>
    <UiIcon :icon="Cancel01Icon" size="20" />
  </div>
</template>
