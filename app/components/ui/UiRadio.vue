<template>
  <label
    class="flex items-start gap-3 cursor-pointer select-none"
    :class="{
      'opacity-60 cursor-not-allowed': disabled,
    }"
  >
    <!-- Input radio hidden -->
    <input
      type="radio"
      class="hidden"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      :disabled="disabled"
      @change="$emit('update:modelValue', value)"
    />

    <!-- Custom radio -->
    <span
      class="relative flex items-center justify-center w-5 h-5 rounded-full border"
      :class="[disabled ? 'border-surface bg-outline' : 'border-primary']"
      role="radio"
      :aria-checked="modelValue === value"
      :aria-disabled="disabled"
    >
      <!-- Bulatan isi -->
      <span
        v-if="modelValue === value"
        class="w-2.5 h-2.5 rounded-full"
        :class="disabled ? 'bg-outline' : 'bg-primary'"
      />
    </span>

    <!-- Label content -->
    <div class="flex flex-col leading-tight">
      <span
        class="text-s-medium"
        :class="disabled ? 'text-surface' : 'text-on-surface'"
      >
        {{ label }}
      </span>
      <span
        v-if="description"
        class="text-s-regular"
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
    type: [String, Number, Boolean],
    required: true,
  },
  value: {
    type: [String, Number, Boolean],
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
    default: "radio",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);
</script>
