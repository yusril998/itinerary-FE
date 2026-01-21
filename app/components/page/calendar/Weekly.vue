<script setup>
import { ref, computed, onMounted } from "vue";
import {
  Clock01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { useCalendar } from "@/composables/useCalendar";

const formatLocalDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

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
const { calendarItems, getCalendarWidgetData } = useCalendar();

const HOUR_HEIGHT = 80;

const fetchWeeklyCalendar = () => {
  const startDate = formatLocalDate(weekDates.value[0].full);
  const endDate = formatLocalDate(weekDates.value[6].full);

  getCalendarWidgetData({
    type: "weekly",
    start_date: startDate,
    end_date: endDate,
  });
};

onMounted(() => {
  updateNowLine();
  setInterval(updateNowLine, 60 * 1000);
  fetchWeeklyCalendar();
});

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

const parseTimeRange = (time) => {
  const [start, end] = time.split("-");
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);

  return {
    startHour: sh,
    startMinute: sm,
    endHour: eh,
    endMinute: em,
    durationInMinutes: eh * 60 + em - (sh * 60 + sm),
  };
};

const getEventStyle = (time) => {
  const { durationInMinutes, startMinute } = parseTimeRange(time);

  return {
    minHeight: `${(durationInMinutes / 60) * HOUR_HEIGHT}px`,
    marginTop: `${(startMinute / 60) * HOUR_HEIGHT}px`,
  };
};

const getCalendarItemsForCell = (day, hourLabel) => {
  const targetDate = formatLocalDate(day.full);
  const cellHour = parseInt(hourLabel.split(":")[0]);

  return calendarItems.value.filter((item) => {
    if (item.day_date !== targetDate) return false;

    const { startHour } = parseTimeRange(item.time);

    return cellHour === startHour;
  });
};

const goPrevWeek = () => {
  currentWeekDate.value.setDate(currentWeekDate.value.getDate() - 7);
  weekDates.value = getWeekDates(currentWeekDate.value);
  fetchWeeklyCalendar();
};

const goNextWeek = () => {
  currentWeekDate.value.setDate(currentWeekDate.value.getDate() + 7);
  weekDates.value = getWeekDates(currentWeekDate.value);
  fetchWeeklyCalendar();
};
</script>

<template>
  <div class="relative">
    <div
      class="flex items-center justify-between md:justify-end gap-2 mb-4 absolute -top-16 right-0"
    >
      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goPrevWeek"
      >
        <UiIcon :icon="ArrowLeft01Icon" size="16" />
      </button>

      <div
        class="px-3 py-2 rounded-md border border-primary md:border-outline text-xs font-medium text-on-surface md:text-inverse-surface"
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

    <div class="w-full md:border border-outline rounded-xl overflow-hidden">
      <div class="grid grid-cols-8 sticky top-0 border-b border-outline z-10">
        <div class="p-3 text-center">
          <UiIcon :icon="Clock01Icon" size="20" class="hidden md:inline" />
        </div>

        <div
          v-for="(d, index) in weekDates"
          :key="index"
          class="p-0 md:p-3 text-center py-2"
        >
          <div
            class="text-xs md:text-sm flex flex-col justify-center md:flex-row md:gap-1"
            :class="isToday(d) ? 'font-bold text-primary' : ''"
          >
            <span>{{ d.date }}</span>
            <span>{{ d.day }}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-8">
        <div class="flex flex-col">
          <div
            v-for="(h, hi) in hours"
            :key="hi"
            class="min-h-12 md:min-h-20 flex justify-center text-xs md:text-sm text-on-surface-variant md:text-on-surface items-start"
          >
            <span :class="hi > 0 && '-mt-2'">{{ h }}</span>
          </div>
        </div>

        <div class="col-span-7 grid grid-cols-7">
          <div
            v-for="(_, indexHour) in Array.from({ length: 7 * hours.length })"
            :key="indexHour"
            class="relative min-h-12 md:min-h-20 border-b border-l border-outline min-w-0"
          >
            <div
              v-if="isCurrentHour(hours[Math.floor(indexHour / 7)])"
              class="absolute left-0 right-0 h-[2px] bg-blue-500"
              :style="{ top: nowPosition + 'px' }"
            >
              <div
                v-if="indexHour % 7 === 0"
                class="absolute bg-blue-500 h-3 w-3 rounded-full -left-[7px] -top-[5px] z-10"
              ></div>
            </div>

            <div class="space-y-1">
              <div
                v-for="it in getCalendarItemsForCell(
                  weekDates[indexHour % 7],
                  hours[Math.floor(indexHour / 7)]
                )"
                :key="it.uuid"
                class="absolute left-0 right-0 text-xs md:text-sm p-2 rounded bg-surface-tint md:mx-2 border-t-4 border-primary z-10"
                :style="getEventStyle(it.time)"
              >
                <div class="font-semibold">{{ it.title }}</div>
                <div class="mt-1 text-on-surface-variant">
                  {{ it.time }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
