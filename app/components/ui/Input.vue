<script setup>
import { computed, ref, watch, onMounted, nextTick } from "vue";
import { AlertDiamondIcon } from "@hugeicons/core-free-icons";
import { EyeIcon, ViewOffSlashIcon } from "@hugeicons/core-free-icons"; // 👈 tambahan

const props = defineProps({
  modelValue: { default: "" },
  placeholder: { type: String, default: "Placeholder" },
  label: { type: String, default: undefined },
  id: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  readonly: { type: Boolean, default: false },
  error: {
    default: false,
    validator: (v) => typeof v === "boolean" || typeof v === "string",
  },
  size: {
    type: String,
    default: "md",
    validator: (v) => ["sm", "md"].includes(v),
  },
  prefix: { type: String, default: undefined },
  suffix: { type: String, default: undefined },
  leftIcon: { type: String, default: undefined },
  rightIcon: { type: String, default: undefined },
  type: {
    type: String,
    default: "text",
    validator: (v) => ["text", "number", "password", "date"].includes(v),
  },
  currency: { type: Boolean, default: false },
  allowZero: { type: Boolean, default: true },
  divider: { type: Boolean, default: false },
  inputClass: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue", "focus", "blur", "iconClick"]);

const internal = ref("");
const showPassword = ref(false); // 👈 state baru

// ======================
// Helpers
// ======================
const isNumeric = computed(() => props.type === "number" || props.currency);

function onlyDigits(v) {
  return String(v ?? "").replace(/[^\d]/g, "");
}
function formatIDR(digits) {
  if (!digits) return "";
  const trimmed = String(digits).replace(/^0+(?=\d)/, "");
  return trimmed.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function toView(v) {
  if (!props.currency) return v ?? "";
  const digits = onlyDigits(v);
  if (!digits && props.allowZero) return "0";
  return formatIDR(digits);
}
function toModel(v) {
  if (!props.currency) return v;
  const digits = onlyDigits(v);
  return digits ? digits : props.allowZero ? "0" : "";
}

watch(
  () => props.modelValue,
  (v) => {
    internal.value = toView(v);
  },
  { immediate: true }
);

// ======================
// Handlers
// ======================
function onInput(e) {
  const el = e.target;
  if (props.currency) {
    const caret = el.selectionStart ?? el.value.length;
    const before = el.value;
    const digits = onlyDigits(before);
    const formatted = formatIDR(digits);
    internal.value = formatted;

    const delta = formatted.length - before.length;
    nextTick(() => {
      const pos = Math.max(0, caret + delta);
      el.setSelectionRange(pos, pos);
    });

    emit("update:modelValue", toModel(formatted));
  } else {
    internal.value = el.value;
    emit("update:modelValue", el.value);
  }
}
function onFocus(e) {
  emit("focus", e);
}
function onBlur(e) {
  if (props.currency) {
    if (!onlyDigits(internal.value) && props.allowZero) {
      internal.value = "0";
      emit("update:modelValue", "0");
    }
  }
  emit("blur", e);
}
function toggleShowPassword() {
  showPassword.value = !showPassword.value;
}

// ======================
// Classes & Attrs
// ======================
const base =
  "w-full flex items-center gap-2 rounded-lg border transition outline-none disabled:bg-surface-tint disabled:text-neutral-400 disabled:cursor-not-allowed";

const paddings = computed(() =>
  props.size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-3 text-base"
);
const background = computed(() =>
  props.disabled ? "bg-surface-tint" : "bg-white"
);
const border = computed(() => {
  if (props.disabled) return "border-outline";
  if (props.error) return "border-red-400 focus-within:border-red-500";
  return "border-neutral-200 focus-within:border-neutral-900";
});
const textInputPadding =
  "flex-1 bg-transparent outline-none placeholder:text-[15px] placeholder:text-neutral-400";

const inputmode = computed(() => (props.currency ? "numeric" : undefined));
const actualType = computed(() =>
  props.currency
    ? "text"
    : props.type === "password" && showPassword.value
    ? "text"
    : props.type
);
const elId = computed(
  () => props.id || `ui-input-${Math.random().toString(36).slice(2)}`
);

onMounted(() => {
  internal.value = toView(props.modelValue);
});
</script>

<template>
  <label class="block w-full">
    <span v-if="label" class="mb-[6px] block text-s-bold text-on-surface">
      {{ label }}
    </span>

    <div :class="[base, paddings, border, background]">
      <!-- Left icon -->
      <div v-if="leftIcon" class="flex items-center gap-2">
        <Icon
          :name="leftIcon"
          class="shrink-0"
          :class="[
            divider ? 'border-r border-danger pr-2 mr-1' : '',
            disabled ? 'text-surface' : '',
          ]"
          @click="$emit('iconClick', 'left')"
        />
        -
      </div>

      <!-- Prefix -->
      <span
        v-if="prefix"
        class="shrink-0 border-r border-outline pr-3 mr-1 text-neutral-500 select-none"
      >
        {{ prefix }}
      </span>

      <!-- Input -->
      <input
        :id="elId"
        :type="actualType"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :inputmode="inputmode"
        :class="[
          textInputPadding,
          inputClass,
          'min-w-0 w-full border-none focus:border-none focus:outline-none',
        ]"
        v-model="internal"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        autocomplete="off"
        spellcheck="false"
      />

      <!-- Suffix -->
      <span v-if="suffix" class="shrink-0 text-neutral-500 select-none">
        {{ suffix }}
      </span>

      <!-- Right icon (custom) -->
      <Icon
        v-if="rightIcon && props.type !== 'password'"
        :name="rightIcon"
        class="shrink-0"
        :class="[
          divider ? 'border-l border-neutral-200 pl-2 ml-1' : '',
          disabled ? 'text-surface' : '',
        ]"
        @click="$emit('iconClick', 'right')"
      />

      <!-- 👇 Eye toggle (khusus password) -->
      <button
        v-if="props.type === 'password'"
        type="button"
        class="shrink-0 p-1 rounded-md hover:bg-black/5"
        @click="toggleShowPassword"
      >
        <UiIcon
          :icon="showPassword ? ViewOffSlashIcon : EyeIcon"
          size="18"
          class="text-neutral-600"
        />
      </button>
    </div>

    <!-- Error -->
    <div
      v-if="typeof error === 'string' && error"
      class="flex items-center gap-2 mt-1"
    >
      <UiIcon :icon="AlertDiamondIcon" size="12" class="text-danger" />
      <p class="text-xs text-danger">{{ error }}</p>
    </div>
  </label>
</template>
