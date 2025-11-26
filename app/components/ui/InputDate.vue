<template>
  <div ref="root" class="relative w-full">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      class="mb-[6px] block text-xs md:text-s-bold text-on-surface font-semibold"
    >
      {{ label }}
    </label>

    <!-- Trigger (read-only input) -->
    <div
      class="flex items-center rounded-lg border border-outline h-[48px] px-3 md:px-5"
      :class="
        props.disabled
          ? 'bg-gray-100 cursor-not-allowed opacity-60'
          : 'bg-white'
      "
    >
      <input
        :id="inputId"
        ref="inputEl"
        :placeholder="placeholder"
        class="flex-1 outline-none bg-transparent cursor-pointer w-full text-sm md:text-base"
        :value="inputText"
        readonly
        @click="toggle"
        @focus="if (!props.disabled) open = true;"
        @keydown.enter.prevent="toggle"
        @keydown.space.prevent="toggle"
        :aria-haspopup="'dialog'"
        :aria-expanded="open ? 'true' : 'false'"
      />

      <button
        type="button"
        class="shrink-0 rounded-md p-1 hover:bg-black/5"
        @click="toggle"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="panelId"
      >
        <UiIcon :icon="Calendar01Icon" size="20" />
      </button>
    </div>

    <div
      v-if="typeof error === 'string' && error"
      class="flex items-center gap-2 mt-1"
    >
      <UiIcon
        :icon="AlertDiamondIcon"
        size="12"
        class="text-danger -mt-[2px]"
      />
      <p class="text-xs text-danger">{{ error }}</p>
    </div>

    <!-- Panel -->
    <div
      v-if="open"
      :id="panelId"
      class="fixed md:absolute mt-2 max-w-[250px] md:-top-0 left-0 md:left-none right-0 md:-right-5 rounded-lg border bg-white shadow-lg p-3 z-10 mx-auto top-[20vh]"
      role="dialog"
      aria-modal="true"
    >
      <!-- Header -->
      <div class="flex items-center justify-between mb-2">
        <button class="p-1 rounded hover:bg-black/5" @click="goPrev">‹</button>

        <div class="flex items-center gap-1 font-semibold select-none">
          <button
            class="px-2 py-1 rounded hover:bg-black/5"
            @click="mode = 'month'"
          >
            {{ months[currentMonth] }}
          </button>
          <button
            class="px-2 py-1 rounded hover:bg-black/5"
            @click="mode = 'year'"
          >
            {{ currentYear }}
          </button>
        </div>

        <button class="p-1 rounded hover:bg-black/5" @click="goNext">›</button>
      </div>

      <!-- Date grid -->
      <div v-if="mode === 'date'">
        <div class="grid grid-cols-7 text-center text-xs text-gray-500 mb-1">
          <span v-for="d in days" :key="d">{{ d }}</span>
        </div>
        <div class="grid grid-cols-7 text-center text-sm">
          <span v-for="n in firstDayOffset" :key="'b' + n"></span>
          <button
            v-for="day in daysInMonth"
            :key="day"
            class="mx-auto my-0.5 h-9 w-9 rounded-full"
            :class="[
              isDisabled(day)
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:bg-primary/10 cursor-pointer',

              isSelected(day) ? 'bg-primary text-white' : '',
              isToday(day) ? 'ring-1 ring-primary' : '',
            ]"
            :disabled="isDisabled(day)"
            @click="!isDisabled(day) && selectDate(day)"
          >
            {{ day }}
          </button>
        </div>
      </div>

      <!-- Month picker -->
      <div v-else-if="mode === 'month'" class="grid grid-cols-3 gap-1">
        <button
          v-for="(m, i) in monthsShort"
          :key="m"
          class="py-2 rounded hover:bg-black/5"
          :class="i === currentMonth ? 'bg-black/5' : ''"
          @click="pickMonth(i)"
        >
          {{ m }}
        </button>
      </div>

      <!-- Year picker -->
      <div v-else class="select-none">
        <div class="flex items-center justify-between mb-2">
          <button
            class="px-2 py-1 rounded hover:bg-black/5"
            @click="yearBase -= 12"
          >
            ⟨
          </button>
          <span class="text-sm text-gray-600">
            {{ yearBase }} – {{ yearBase + 11 }}
          </span>
          <button
            class="px-2 py-1 rounded hover:bg-black/5"
            @click="yearBase += 12"
          >
            ⟩
          </button>
        </div>
        <div class="grid grid-cols-3 gap-1">
          <button
            v-for="i in 12"
            :key="i"
            class="py-2 rounded hover:bg-black/5"
            :class="
              yearBase + i - 1 === currentYear ? 'bg-black/5 font-medium' : ''
            "
            @click="pickYear(yearBase + i - 1)"
          >
            {{ yearBase + i - 1 }}
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="flex justify-between items-center mt-3 pt-2 border-t">
        <button
          class="text-xs px-2 py-1 rounded hover:bg-black/5"
          @click="setToday"
        >
          Today
        </button>
        <button
          class="text-xs px-2 py-1 rounded hover:bg-black/5"
          @click="open = false"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { Calendar01Icon, AlertDiamondIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  modelValue: { type: Date, default: null },
  placeholder: { type: String, default: "dd/mm/yyyy" },
  label: { type: String, default: "" },
  id: { type: String, default: undefined },
  disabled: { type: Boolean, default: false },
  minDate: { type: Date, default: null },
  error: {
    default: false,
    validator: (v) => typeof v === "boolean" || typeof v === "string",
  },
});
const emit = defineEmits(["update:modelValue"]);

const rand = Math.random().toString(36).slice(2, 8);
const inputId = computed(() => props.id ?? `date-input-${rand}`);
const panelId = `date-panel-${rand}`;

const root = ref(null);
const inputEl = ref(null);
const open = ref(false);

const today = new Date();
let init;

if (props.modelValue) {
  init =
    props.modelValue instanceof Date
      ? props.modelValue
      : new Date(props.modelValue);
} else {
  init = today;
}

const currentMonth = ref(init.getMonth());
const currentYear = ref(init.getFullYear());
const selected = ref(props.modelValue ?? null);
const mode = ref("date");
const yearBase = ref(Math.floor(currentYear.value / 12) * 12);

const inputText = computed(() => {
  if (!selected.value) return "";
  return formatDate(selected.value);
});

const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const months = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];
const monthsShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const firstDayOffset = computed(() =>
  new Date(currentYear.value, currentMonth.value, 1).getDay()
);
const daysInMonth = computed(() =>
  new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
);

function formatDate(d) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function setPanelTo(d) {
  currentMonth.value = d.getMonth();
  currentYear.value = d.getFullYear();
  yearBase.value = Math.floor(currentYear.value / 12) * 12;
}

function toggle() {
  if (props.disabled) return;
  open.value = !open.value;
  mode.value = "date";
}

function selectDate(day) {
  const dt = new Date(currentYear.value, currentMonth.value, day);
  selected.value = dt;
  emit("update:modelValue", dt);
  open.value = false;
}

function isSelected(day) {
  if (!selected.value) return false;
  return (
    selected.value.getDate() === day &&
    selected.value.getMonth() === currentMonth.value &&
    selected.value.getFullYear() === currentYear.value
  );
}

function isToday(day) {
  const t = new Date();
  return (
    t.getDate() === day &&
    t.getMonth() === currentMonth.value &&
    t.getFullYear() === currentYear.value
  );
}

function goPrev() {
  if (mode.value === "year") {
    yearBase.value -= 12;
    return;
  }
  if (currentMonth.value === 0) {
    currentMonth.value = 11;
    currentYear.value--;
  } else currentMonth.value--;
}
function goNext() {
  if (mode.value === "year") {
    yearBase.value += 12;
    return;
  }
  if (currentMonth.value === 11) {
    currentMonth.value = 0;
    currentYear.value++;
  } else currentMonth.value++;
}

function pickMonth(i) {
  currentMonth.value = i;
  mode.value = "date";
}
function pickYear(y) {
  currentYear.value = y;
  mode.value = "date";
}

function setToday() {
  const dt = new Date();
  selected.value = dt;
  emit("update:modelValue", dt);
  setPanelTo(dt);
}

function onClickOutside(e) {
  if (!root.value) return;
  if (!root.value.contains(e.target)) open.value = false;
}

function isDisabled(day) {
  if (!props.minDate) return false;

  const date = new Date(currentYear.value, currentMonth.value, day);
  return date < props.minDate;
}

onMounted(() => document.addEventListener("mousedown", onClickOutside));
onBeforeUnmount(() =>
  document.removeEventListener("mousedown", onClickOutside)
);

watch(
  () => props.modelValue,
  (v) => {
    selected.value = v ?? null;
    if (v) setPanelTo(v);
  }
);
</script>
