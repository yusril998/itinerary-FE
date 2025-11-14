<script setup>
import { ref, computed, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "111-2222-3333",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: "",
  },
  error: {
    // boolean | string
    default: false,
    validator: (v) => typeof v === "boolean" || typeof v === "string",
  },
  size: {
    type: String,
    default: "md",
    validator: (v) => ["sm", "md"].includes(v),
  },
  countries: {
    type: Array,
    default: () => [
      { code: "ID", dial: "+62" },
      // { code: "SG", dial: "+65" },
      // { code: "MY", dial: "+60" },
      // { code: "TH", dial: "+66" },
      // { code: "PH", dial: "+63" },
      // { code: "VN", dial: "+84" },
      // { code: "US", dial: "+1" },
      // { code: "GB", dial: "+44" },
    ],
    validator: (arr) =>
      Array.isArray(arr) &&
      arr.every(
        (c) =>
          c &&
          typeof c.code === "string" &&
          typeof c.dial === "string" &&
          c.code.length > 0 &&
          c.dial.startsWith("+")
      ),
  },
  defaultCountry: {
    type: String,
    default: "ID",
  },
});

const emit = defineEmits(["update:modelValue", "countryChange"]);

const internal = ref(props.modelValue || "");
const selectedCode = ref(
  props.defaultCountry ??
    (props.countries[0] && props.countries[0].code) ??
    "ID"
);

const selectedCountry = computed(() => {
  return (
    props.countries.find((c) => c.code === selectedCode.value) ??
    props.countries[0] ?? { code: "ID", dial: "+62" }
  );
});

watch(
  () => props.modelValue,
  (v) => {
    internal.value = v || "";
  }
);

watch(selectedCode, (code) => {
  const c = props.countries.find((c) => c.code === code);
  if (c) emit("countryChange", c);
});

function onInput(e) {
  const el = e.target;
  internal.value = el.value;
  emit("update:modelValue", el.value);
}

const paddings = computed(() =>
  props.size === "sm" ? "h-10 px-3 text-sm" : "h-12 px-4 text-s"
);

const border = computed(() => {
  if (props.disabled) return "border-outline";
  if (props.error) return "border-red-400 focus-within:border-red-500";
  return "border-neutral-200 focus-within:border-neutral-900";
});
function preventLeadingZero(e) {
  // Hanya blok kalau input kosong & user menekan '0'
  if (e.key === "0" && internal.value.length === 0) {
    e.preventDefault();
  }
}

const open = ref(false);
function toggleDropdown() {
  if (props.disabled) return;
  open.value = !open.value;
}
function selectCountry(c) {
  selectedCode.value = c.code;
  open.value = false;
}
</script>

<template>
  <div class="w-full relative" v-click-outside="() => (open = false)">
    <span
      v-if="label"
      class="mb-[3px] block text-s-bold text-on-surface font-semibold"
    >
      {{ label }}
    </span>
    <div
      :class="[
        'flex items-center rounded-lg border transition bg-white disabled:bg-surface-tint',
        paddings,
        border,
      ]"
    >
      <!-- Custom Dropdown -->
      <div
        class="flex items-center gap-2 cursor-pointer px-2 relative"
        @click="toggleDropdown"
      >
        <img
          :src="`https://flagcdn.com/w20/${selectedCountry.code.toLowerCase()}.png`"
          class="h-4 w-6 object-cover rounded-sm"
          alt="flag"
        />
        <span>{{ selectedCountry.dial }}</span>
        <svg
          class="w-4 h-4 text-neutral-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      <!-- Divider -->
      <span class="text-neutral-300 px-1">|</span>

      <!-- Input nomor telepon -->
      <input
        :placeholder="placeholder"
        :disabled="disabled"
        v-model="internal"
        @keydown="preventLeadingZero"
        @input="onInput"
        class="flex-1 pl-2 outline-none bg-transparent placeholder:text-neutral-400"
      />
    </div>

    <!-- Dropdown list -->
    <ul
      v-if="open"
      class="absolute z-10 mt-1 max-h-48 overflow-auto w-40 bg-white border border-outline rounded-lg shadow-lg"
    >
      <li
        v-for="c in countries"
        :key="c.code"
        @click="selectCountry(c)"
        class="flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-neutral-100"
      >
        <img
          :src="`https://flagcdn.com/w20/${c.code.toLowerCase()}.png`"
          class="h-4 w-6 object-cover rounded-sm"
          alt="flag"
        />
        <span>{{ c.dial }}</span>
      </li>
    </ul>

    <p
      v-if="typeof error === 'string' && error"
      class="mt-1 text-sm text-danger"
    >
      {{ error }}
    </p>
  </div>
</template>
