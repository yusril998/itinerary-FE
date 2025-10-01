<template>
  <label
    class="flex items-center gap-3 cursor-pointer select-none"
    :class="{ 'opacity-60 cursor-not-allowed': disabled }"
  >
    <!-- Label & description -->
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

    <!-- Hidden input -->
    <input
      type="checkbox"
      class="hidden"
      :checked="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', !modelValue)"
    />

    <!-- Custom toggle -->
    <span
      class="relative flex items-center w-[36px] h-3 rounded-full transition-colors duration-300"
      :class="['bg-outline']"
    >
      <!-- Circle -->
      <span
        class="absolute -top-1.5 left-2.5 flex items-center justify-center w-6 h-6 rounded-full shadow transition-all duration-300"
        :class="[
          modelValue
            ? 'translate-x-1.5 bg-primary'
            : '-translate-x-3.5 bg-surface',
          disabled ? 'bg-surface' : '',
        ]"
      >
        <!-- Icon ceklis -->
        <svg
          v-if="modelValue"
          xmlns="http://www.w3.org/2000/svg"
          class="w-4 h-4 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>

        <!-- Icon silang -->
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          class="w-3.5 h-3.5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </span>
    </span>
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
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);
</script>
