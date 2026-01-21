<script setup>
import { ref, computed } from "vue";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { tripColors } from "@/datas/tripColors";
import { useCalendar } from "@/composables/useCalendar";
import { onMounted, watch } from "vue";

const { calendarItems, getCalendarWidgetData, loading } = useCalendar();

const currentMonth = ref(new Date());
const selectedDate = ref(null);
const showModal = ref(false);
const modalDate = ref(null);

const modalTrips = computed(() => {
  if (!modalDate.value) return [];
  return itineraryByDate.value[modalDate.value] || [];
});

const getMonthRange = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  return {
    start: formatLocalDate(firstDay),
    end: formatLocalDate(lastDay),
  };
};

const fetchMonthlyCalendar = () => {
  const month = formatMonth(currentMonth.value);

  getCalendarWidgetData({
    type: "monthly",
    start_date: month,
    end_date: month,
  });
};

onMounted(fetchMonthlyCalendar);

watch(currentMonth, () => {
  fetchMonthlyCalendar();
});

const selectDate = (date) => {
  const key = formatLocalDate(date);
  selectedDate.value = selectedDate.value === key ? null : key;
};

const getTripsByDate = (date) => {
  return itineraryByDate.value[formatLocalDate(date)] || [];
};

const getItineraryColor = (uuid) => {
  let hash = 0;

  for (let i = 0; i < uuid.length; i++) {
    hash = uuid.charCodeAt(i) + ((hash << 5) - hash);
  }

  const index = Math.abs(hash) % tripColors.length;
  return tripColors[index];
};

const formatLocalDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
};

const itineraryByDate = computed(() => {
  const map = {};

  calendarItems.value.forEach((it) => {
    if (!map[it.day_date]) map[it.day_date] = [];
    map[it.day_date].push(it);
  });

  return map;
});

const isToday = (date) => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

const formatMonth = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
};

const expandItineraryDates = (itinerary) => {
  const dates = [];

  let current = parseLocalDate(itinerary.start_date);
  const end = parseLocalDate(itinerary.end_date);

  while (current <= end) {
    dates.push(formatLocalDate(current));
    current.setDate(current.getDate() + 1);
  }

  return dates;
};

const monthDays = computed(() => {
  const year = currentMonth.value.getFullYear();
  const month = currentMonth.value.getMonth();

  const firstOfMonth = new Date(year, month, 1);
  const day = firstOfMonth.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;

  const startDate = new Date(firstOfMonth);
  startDate.setDate(firstOfMonth.getDate() + diffToMonday);

  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);

    return {
      date: d,
      day: d.getDate(),
      isCurrentMonth: d.getMonth() === month,
    };
  });
});

const monthLabel = computed(() =>
  currentMonth.value
    .toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })
    .replace(" ", ", ")
);
const goPrevMonth = () => {
  currentMonth.value = new Date(
    currentMonth.value.getFullYear(),
    currentMonth.value.getMonth() - 1,
    1
  );
};

const goNextMonth = () => {
  currentMonth.value = new Date(
    currentMonth.value.getFullYear(),
    currentMonth.value.getMonth() + 1,
    1
  );
};

const onSeeAllActivities = (date) => {
  console.log(date);
  const key = formatLocalDate(date);
  modalDate.value = key;
  showModal.value = true;
};

const formattedModalTitle = computed(() => {
  if (!modalDate.value) return "";

  const date = new Date(modalDate.value);
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
});
</script>

<template>
  <div>
    <div class="flex items-center justify-between md:justify-end gap-2 mb-4">
      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goPrevMonth"
      >
        <UiIcon :icon="ArrowLeft01Icon" size="16" />
      </button>

      <div
        class="px-3 py-2 rounded-md border border-primary md:border-outline text-xs font-medium text-inverse-surface"
      >
        {{ monthLabel }}
      </div>

      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goNextMonth"
      >
        <UiIcon :icon="ArrowRight01Icon" size="16" />
      </button>
    </div>

    <div class="md:border border-outline rounded-xl overflow-hidden">
      <div class="grid grid-cols-7 border-b border-outline">
        <div
          v-for="day in ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']"
          :key="day"
          class="p-3 text-center text-sm font-medium text-on-surface-variant"
        >
          {{ day }}
        </div>
      </div>

      <div class="grid grid-cols-7">
        <div
          v-for="(d, index) in monthDays"
          :key="index"
          class="md:border-r md:border-b border-outline h-12 md:h-[180px] p-2 relative"
          :class="[
            d.isCurrentMonth
              ? 'bg-background'
              : 'bg-surface-tint text-on-surface-variant',
          ]"
        >
          <div
            class="absolute inset-0 bottom-0 p-0 md:p-2 h-full items-center md:items-end text-sm font-medium flex flex-col gap-0.5 cursor-pointer justify-center md:justify-end"
            @click.stop="onSeeAllActivities(d.date)"
          >
            <div
              :class="[
                isToday(d.date) ? 'text-primary font-bold' : 'text-on-surface',
                d.isCurrentMonth ? '' : 'text-surface',
              ]"
            >
              {{ d.day }}
            </div>
          </div>
          <div
            v-if="getTripsByDate(d.date).length"
            class="flex items-center gap-0.5 md:hidden absolute bottom-1"
          >
            <span
              v-for="i in Math.min(getTripsByDate(d.date).length, 3)"
              :key="i"
              class="w-2 h-0.5 rounded-full bg-primary"
            />
            <span
              v-if="getTripsByDate(d.date).length > 3"
              class="text-[8px] text-on-surface font-medium ml-0.5 absolute -right-2 bottom-0"
            >
              {{ getTripsByDate(d.date).length - 3 }}+
            </span>
          </div>

          <div class="space-y-1">
            <div
              v-for="it in (
                itineraryByDate[formatLocalDate(d.date)] || []
              ).slice(0, 3)"
              :key="it.uuid"
              class="text-xs px-3 py-2 rounded-lg truncate font-medium borde hidden md:block"
              :class="[
                getItineraryColor(it.uuid).bg,
                getItineraryColor(it.uuid).border,
              ]"
            >
              {{ it.title }}
            </div>

            <button
              v-if="(itineraryByDate[formatLocalDate(d.date)] || []).length > 3"
              class="text-xs px-3 py-2 rounded-lg truncate font-medium border border-outline w-full text-inverse-surface text-left cursor-pointer hidden md:inline relative z-10"
              @click.stop="onSeeAllActivities(d.date)"
            >
              See all activities
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="selectedDate"
      class="md:hidden mt-4 border-t border-outline pt-4 space-y-2"
    >
      <div
        v-for="it in itineraryByDate[selectedDate]"
        :key="it.uuid"
        class="border border-outline rounded-lg"
      >
        <div
          class="p-3 rounded text-xs font-medium"
          :class="[getItineraryColor(it.uuid).borderTop]"
        >
          {{ it.title }}
          <div class="text-on-surface-variant text-xs mt-1">{{ it.time }}</div>
        </div>
      </div>
    </div>
  </div>

  <UiModal
    v-model="showModal"
    :title="formattedModalTitle"
    :drawer="true"
    :is-footer="false"
    width-class="max-w-xl"
  >
    <div
      class="px-6 pb-6 space-y-3 max-h-[70vh] overflow-y-auto hide-scrollbar"
    >
      <div
        v-for="it in modalTrips"
        :key="it.uuid"
        class="border border-outline rounded-lg"
      >
        <div
          class="p-3 text-sm font-medium rounded-t-lg"
          :class="[getItineraryColor(it.uuid).borderTop]"
        >
          {{ it.title }}
        </div>

        <div class="px-3 pb-3 text-xs text-on-surface-variant">
          <div>{{ it.time }}</div>
        </div>
      </div>

      <div
        v-if="!modalTrips.length"
        class="text-center text-sm text-on-surface-variant py-6"
      >
        No activities found
      </div>
    </div>
  </UiModal>
</template>
