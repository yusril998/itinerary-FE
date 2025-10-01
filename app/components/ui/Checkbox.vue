<template>
  <label
    class="flex items-start gap-3 cursor-pointer select-none"
    :class="{ 'opacity-60 cursor-not-allowed': disabled }"
  >
    <!-- Hidden input -->
    <input
      type="checkbox"
      class="hidden"
      :name="name"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', !modelValue)"
    />

    <!-- Custom checkbox -->
    <span
      class="relative flex items-center justify-center w-5 h-5 rounded border"
      :class="[
        disabled && indeterminate
          ? 'border-surface bg-outline'
          : disabled && !indeterminate
          ? 'border-none bg-surface'
          : modelValue
          ? 'bg-primary border-primary'
          : 'border-primary bg-white',
      ]"
    >
      <!-- Icon centang -->
      <svg
        v-if="modelValue && !indeterminate"
        xmlns="http://www.w3.org/2000/svg"
        class="w-3.5 h-3.5 text-white"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>

      <!-- Icon minus -->
      <svg
        v-else-if="modelValue && indeterminate"
        xmlns="http://www.w3.org/2000/svg"
        class="w-3.5 h-3.5"
        :class="[disabled ? 'text-surface' : 'text-white']"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      >
        <line x1="6" y1="12" x2="18" y2="12" />
      </svg>
    </span>

    <!-- Label -->
    <div class="flex flex-col leading-tight">
      <span
        class="text-s-medium"
        :class="disabled ? 'text-surface' : 'text-on-surface'"
      >
        {{ label }}
      </span>
      <span
        v-if="description"
        class="text-xs-regular"
        :class="disabled ? 'text-surface' : 'text-on-surface-variant'"
      >
        {{ description }}
      </span>
    </div>
  </label>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  label: {
    type: String,
    required: true,
    validator: (v) => typeof v === "string" && v.trim().length > 0,
  },
  description: {
    type: String,
    default: undefined,
  },
  name: {
    type: String,
    default: "checkbox",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  indeterminate: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);
</script>
