<script setup lang="ts">
type BadgeSize = "small" | "large";
type BadgeType = "info" | "danger" | "warning" | "success" | "neutral";

// ✅ defineProps + withDefaults untuk type hint + default value
const props = withDefaults(
  defineProps<{
    size?: BadgeSize;
    text?: string;
    badgeType?: BadgeType;
  }>(),
  {
    size: "small",
    text: "status",
    badgeType: "info",
  }
);

const baseClass = "rounded-lg border w-max";
const sizeClasses: Record<BadgeSize, string> = {
  small: "py-1 px-2 text-xs-medium",
  large: "py-[3px] px-[10px] text-s-medium",
};

const typeClasses: Record<BadgeType, string> = {
  info: "border-info bg-info-surface text-info",
  danger: "border-danger bg-danger-surface text-danger",
  warning: "border-warning bg-warning-surface text-warning",
  success: "border-success bg-success-surface text-success",
  neutral: "border-surface bg-surface-tint text-inverse-surface",
};
</script>

<template>
  <div
    :class="[baseClass, sizeClasses[props.size], typeClasses[props.badgeType]]"
  >
    {{ props.text }}
  </div>
</template>
