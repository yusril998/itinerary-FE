<script setup>
const baseClass = "rounded-lg border w-max";

const sizeClasses = {
  small: "py-1 px-2 text-xs-medium",
  large: "py-[3px] px-[10px] text-s-medium",
};

const typeClasses = {
  info: "border-info bg-info-surface text-info",
  danger: "border-danger bg-danger-surface text-danger",
  warning: "border-warning bg-warning-surface text-warning",
  success: "border-success bg-success-surface text-success",
  neutral: "border-surface bg-surface-tint text-inverse-surface",
};

const props = defineProps({
  size: {
    type: String,
    default: "small",
    validator: (val) => ["small", "large"].includes(val),
  },
  text: {
    type: String,
    default: "status",
  },
  badgeType: {
    type: String,
    default: "info",
    validator: (val) =>
      ["info", "danger", "warning", "success", "neutral"].includes(val),
  },
});
</script>

<template>
  <div
    :class="[baseClass, sizeClasses[props.size], typeClasses[props.badgeType]]"
  >
    {{ props.text }}
  </div>
</template>
