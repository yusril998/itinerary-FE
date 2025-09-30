<template>
  <button
    :class="[baseClass, sizeClasses[props.size], typeClasses[props.buttonType]]"
  >
    <!-- Icon kiri -->
    <UiIcon
      v-if="resolvedIcon && props.iconPosition === 'left'"
      :icon="resolvedIcon"
      size="20"
    />

    {{ props.text }}

    <!-- Icon kanan -->
    <UiIcon
      v-if="resolvedIcon && props.iconPosition === 'right'"
      :icon="resolvedIcon"
      size="20"
    />
  </button>
</template>

<script setup lang="ts">
import type { Component } from "vue";
import { computed } from "vue";
import { ArrowRight02Icon, ArrowLeftIcon } from "@hugeicons/core-free-icons";

type ButtonSize = "small" | "large";
type ButtonType =
  | "primary"
  | "primary-outline"
  | "primary-none"
  | "black"
  | "black-outline"
  | "black-none"
  | "disable"
  | "disable-none";
type IconPosition = "left" | "right";

const props = withDefaults(
  defineProps<{
    size?: ButtonSize;
    text?: string;
    buttonType?: ButtonType;
    icon?: Component; // optional custom icon
    iconPosition?: IconPosition;
  }>(),
  {
    size: "large",
    text: "status",
    buttonType: "primary",
    icon: undefined,
    iconPosition: undefined,
  }
);

const baseClass =
  "rounded-full border flex items-center cursor-pointer justify-center gap-2  duration-300";
const sizeClasses: Record<ButtonSize, string> = {
  small: "h-[36px] px-4 text-xs-bold",
  large: "h-[48px] px-5 text-s-bold",
};

const typeClasses: Record<ButtonType, string> = {
  primary:
    "border-primary bg-primary text-white hover:bg-primary-surface hover:text-primary",
  "primary-outline":
    "border-primary bg-white text-primary hover:bg-primary-surface",
  "primary-none":
    "border-none bg-transparent text-primary hover:bg-primary-surface",
  black:
    "border-black bg-on-surface text-white hover:bg-surface-tint hover:text-black",
  "black-outline": "border-black bg-white text-black hover:bg-surface-tint",
  "black-none": "border-none text-black hover:bg-surface-tint",
  disable: "border-outline bg-surface-tint text-surface cursor-not-allowed",
  "disable-none": "border-none text-surface cursor-not-allowed",
};

// ✅ logika: kalau ada custom icon → pakai itu
// kalau tidak ada, tapi ada iconPosition → pakai default arrow sesuai posisi
// kalau keduanya kosong → undefined
const resolvedIcon = computed<Component | undefined>(() => {
  if (props.icon) return props.icon;
  if (props.iconPosition === "left") return ArrowLeftIcon;
  if (props.iconPosition === "right") return ArrowRight02Icon;
  return undefined;
});
</script>

<style lang="scss" scoped></style>
