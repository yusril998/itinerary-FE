<script setup>
import { ref, computed, onMounted } from "vue";
import {
  Clock01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

const DEFAULT_ITINERARY_HOUR = 8;

const getWeekDates = (baseDate) => {
  const day = baseDate.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;

  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + diffToMonday);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);

    return {
      date: d.getDate(),
      day: d.toLocaleDateString("en-US", { weekday: "short" }),
      full: d,
    };
  });
};

const currentWeekDate = ref(new Date());
const weekDates = ref(getWeekDates(currentWeekDate.value));

const now = ref({ hour: null, minute: null });
const nowPosition = ref(0);

const props = defineProps({
  itineraries: {
    type: Array,
    default: () => [],
  },
});

const getItinerariesForDate = (date) => {
  const target = date.toISOString().slice(0, 10);

  return props.itineraries.filter(
    (it) => target >= it.start_date && target <= it.end_date
  );
};

const hours = Array.from({ length: 19 }, (_, i) => {
  const hour = i + 6;
  return `${hour.toString().padStart(2, "0")}:00`;
});

const isToday = (d) => {
  const today = new Date();
  return (
    d.full.getDate() === today.getDate() &&
    d.full.getMonth() === today.getMonth() &&
    d.full.getFullYear() === today.getFullYear()
  );
};

const isCurrentHour = (hourLabel) => {
  return parseInt(hourLabel.split(":")[0]) === now.value.hour;
};

const updateNowLine = () => {
  const current = new Date();
  now.value.hour = current.getHours();
  now.value.minute = current.getMinutes();
  nowPosition.value = (now.value.minute / 60) * 80;
};

onMounted(() => {
  updateNowLine();
  setInterval(updateNowLine, 60 * 1000);
});

const weekLabel = computed(() => {
  const start = weekDates.value[0].full;
  const end = weekDates.value[6].full;

  return `${start.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })} – ${end.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
});

const getItinerariesForCell = (date, hourLabel) => {
  const targetDate = date.toISOString().slice(0, 10);
  const hour = parseInt(hourLabel.split(":")[0]);

  if (hour !== DEFAULT_ITINERARY_HOUR) return [];

  return props.itineraries.filter((it) => {
    return targetDate >= it.start_date && targetDate <= it.end_date;
  });
};

const goPrevWeek = () => {
  currentWeekDate.value.setDate(currentWeekDate.value.getDate() - 7);
  weekDates.value = getWeekDates(currentWeekDate.value);
};

const goNextWeek = () => {
  currentWeekDate.value.setDate(currentWeekDate.value.getDate() + 7);
  weekDates.value = getWeekDates(currentWeekDate.value);
};
</script>

<template>
  <div>
    <div class="flex items-center justify-end gap-2 mb-4">
      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goPrevWeek"
      >
        <UiIcon :icon="ArrowLeft01Icon" size="16" />
      </button>

      <div
        class="px-3 py-2 rounded-md border border-outline text-xs font-medium text-inverse-surface"
      >
        {{ weekLabel }}
      </div>

      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goNextWeek"
      >
        <UiIcon :icon="ArrowRight01Icon" size="16" />
      </button>
    </div>

    <div class="min-w-max border border-outline rounded-xl overflow-auto">
      <div class="grid grid-cols-8 sticky top-0 border-b border-outline z-10">
        <div class="p-3 text-center">
          <UiIcon :icon="Clock01Icon" size="20" />
        </div>

        <div
          v-for="(d, index) in weekDates"
          :key="index"
          class="p-3 text-center"
        >
          <div
            class="text-sm"
            :class="isToday(d) ? 'font-bold text-primary' : ''"
          >
            {{ d.date }} {{ d.day }}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-8">
        <div class="flex flex-col">
          <div
            v-for="(h, hi) in hours"
            :key="hi"
            class="h-20 flex justify-center text-sm"
          >
            <span v-if="hi > 0" class="-mt-4">{{ h }}</span>
          </div>
        </div>

        <div class="col-span-7 grid grid-cols-7">
          <div
            v-for="(_, indexHour) in Array.from({ length: 7 * hours.length })"
            :key="indexHour"
            class="relative h-20 border-b border-l border-outline"
          >
            <div
              v-if="isCurrentHour(hours[Math.floor(indexHour / 7)])"
              class="absolute left-0 right-0 h-[2px] bg-blue-500"
              :style="{ top: nowPosition + 'px' }"
            >
              <div
                v-if="indexHour % 7 === 0"
                class="absolute bg-blue-500 h-3 w-3 rounded-full -left-[7px] -top-[5px]"
              ></div>
            </div>

            <div class="space-y-1">
              <div
                v-for="it in getItinerariesForCell(
                  weekDates[indexHour % 7].full,
                  hours[Math.floor(indexHour / 7)]
                )"
                :key="it.uuid"
                class="text-[10px] px-2 py-1 rounded bg-primary/10 text-primary truncate"
              >
                {{ it.trip_name }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
