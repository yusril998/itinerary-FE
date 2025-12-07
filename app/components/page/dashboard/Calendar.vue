<template>
  <div
    class="md:w-1/3 flex-none border border-outline rounded-xl md:rounded-[24px] mt-4 md:mt-0"
  >
    <div ref="root" class="relative w-full">
      <!-- Panel -->
      <div
        :id="panelId"
        class="p-4 z-10 mx-auto"
        role="dialog"
        aria-modal="true"
      >
        <!-- Header -->
        <div class="flex items-center justify-between mb-8">
          <div
            class="flex items-center gap-1 font-semibold select-none text-base md:text-xl"
          >
            <button
              class="py-1 rounded hover:bg-black/5"
              @click="mode = 'month'"
            >
              {{ months[currentMonth] }},
            </button>
            <button
              class="py-1 rounded hover:bg-black/5"
              @click="mode = 'year'"
            >
              {{ currentYear }}
            </button>
          </div>

          <div class="flex gap-3">
            <div
              class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
              @click="goPrev"
            >
              <UiIcon :icon="ArrowLeft01Icon" size="20" />
            </div>
            <div
              class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
              @click="goNext"
            >
              <UiIcon :icon="ArrowRight01Icon" size="20" />
            </div>
          </div>
        </div>

        <!-- Date grid -->
        <div v-if="mode === 'date'">
          <div class="grid grid-cols-7 text-center text-sm font-medium mb-1">
            <span v-for="d in days" :key="d">{{ d }}</span>
          </div>
          <div
            class="grid grid-cols-7 text-center text-sm mt-2 border-t border-outline pt-2"
          >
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
                isItineraryDay(day) ? 'bg-primary text-white' : '',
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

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
  itineraryDates: { type: Set, default: () => new Set() },
});
const emit = defineEmits(["update:modelValue"]);

const rand = Math.random().toString(36).slice(2, 8);
const panelId = `date-panel-${rand}`;

const root = ref(null);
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

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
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

function isItineraryDay(day) {
  const d = new Date(currentYear.value, currentMonth.value, day);
  const key = d.toISOString().split("T")[0]; // yyyy-mm-dd
  return props.itineraryDates.has(key);
}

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
