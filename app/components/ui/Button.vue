<template>
  <button
    :class="[
      baseClass,
      sizeClasses[props.size],
      typeClasses[props.buttonType],
      customClass,
    ]"
    :disabled="props.loading || props.buttonType === 'disable'"
  >
    <span v-if="props.loading" class="loader"></span>

    <template v-else>
      <UiIcon
        v-if="resolvedIcon && props.iconPosition === 'left'"
        :icon="resolvedIcon"
        size="20"
      />
      {{ props.text }}
      <slot />
      <UiIcon
        v-if="resolvedIcon && props.iconPosition === 'right'"
        :icon="resolvedIcon"
        size="20"
      />
    </template>
  </button>
</template>

<script setup>
import { computed } from "vue";
import { ArrowRight02Icon, ArrowLeftIcon } from "@hugeicons/core-free-icons";

const baseClass =
  "rounded-full border flex items-center cursor-pointer justify-center gap-2 duration-300";

const sizeClasses = {
  small: "h-[36px] px-4 text-xs font-semibold",
  large: "h-8 md:h-12 px-5 text-xs md:text-base font-semibold",
};

const typeClasses = {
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

const props = defineProps({
  size: {
    type: String,
    default: "large",
    validator: (val) => ["small", "large"].includes(val),
  },
  text: {
    type: String,
    default: "status",
  },
  buttonType: {
    type: String,
    default: "primary",
    validator: (val) =>
      [
        "primary",
        "primary-outline",
        "primary-none",
        "black",
        "black-outline",
        "black-none",
        "disable",
        "disable-none",
      ].includes(val),
  },
  icon: {
    type: Object,
    default: undefined,
  },
  customClass: {
    type: String,
    default: "",
  },
  iconPosition: {
    type: String,
    default: undefined,
    validator: (val) => ["left", "right", undefined].includes(val),
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["doAction"]);

const resolvedIcon = computed(() => {
  if (props.icon) return props.icon;
  if (props.iconPosition === "left") return ArrowLeftIcon;
  if (props.iconPosition === "right") return ArrowRight02Icon;
  return undefined;
});
</script>

<style scoped>
.loader {
  width: 18px;
  height: 18px;
  border: 2px solid #666;
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
