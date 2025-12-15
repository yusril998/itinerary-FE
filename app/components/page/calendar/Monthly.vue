<script setup>
import { ref, computed } from "vue";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

const currentMonth = ref(new Date());

const props = defineProps({
  itineraries: {
    type: Array,
    default: () => [],
  },
});

const itineraryByDate = computed(() => {
  const map = {};

  props.itineraries.forEach((it) => {
    const dates = expandItineraryDates(it);

    dates.forEach((date) => {
      if (!map[date]) map[date] = [];
      map[date].push(it);
    });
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

const expandItineraryDates = (itinerary) => {
  const dates = [];
  let current = new Date(itinerary.start_date);
  const end = new Date(itinerary.end_date);

  while (current <= end) {
    dates.push(current.toISOString().slice(0, 10));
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
  currentMonth.value.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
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
</script>

<template>
  <div>
    <div class="flex items-center justify-end gap-2 mb-4">
      <button
        class="p-2 rounded-md border border-outline hover:bg-surface-variant cursor-pointer"
        @click="goPrevMonth"
      >
        <UiIcon :icon="ArrowLeft01Icon" size="16" />
      </button>

      <div
        class="px-3 py-2 rounded-md border border-outline text-xs font-medium text-inverse-surface"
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

    <div class="border border-outline rounded-xl overflow-hidden">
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
          class="border-r border-b border-outline h-12 md:h-[180px] p-2 relative"
          :class="[
            d.isCurrentMonth
              ? 'bg-background'
              : 'bg-surface-tint text-on-surface-variant',
          ]"
        >
          <div
            class="text-sm font-medium mb-1 absolute bottom-0 right-3 text-on-surface"
            :class="[
              isToday(d.date) ? 'text-primary font-bold' : '',
              d.isCurrentMonth ? '' : 'text-surface',
            ]"
          >
            {{ d.day }}
          </div>

          <div class="space-y-1">
            <div
              v-for="it in itineraryByDate[d.date.toISOString().slice(0, 10)]"
              :key="it.uuid"
              class="text-xs px-2 py-1 rounded bg-primary/10 text-primary truncate"
            >
              {{ it.trip_name }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
