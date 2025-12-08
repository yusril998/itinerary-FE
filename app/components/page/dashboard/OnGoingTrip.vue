<template>
  <div class="flex-1">
    <div
      class="text-base md:text-xl font-semibold w-full mb-3 md:mb-5 mt-5 md:mt-0"
    >
      <span>On Going Trip</span>
    </div>

    <div v-if="trip" class="pb-8">
      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
      </div>

      <div
        class="md:max-h-[380px] overflow-auto"
        v-if="!loadingItinerary && filteredItems.length"
      >
        <TimelineDestinatonSection
          :items="filteredItems"
          :trip="tripDetail"
          :isViewOnly="true"
        />
      </div>

      <p
        v-else-if="!loadingItinerary"
        class="text-on-surface-variant text-center mt-5"
      >
        No items found for this category.
      </p>
    </div>

    <div v-else class="text-on-surface-variant text-center px-8 pb-8 mt-4">
      <div class="w-full flex items-center justify-center h-[450px]">
        <EmptyState text="No On Going Trip yet" width="120px" height="120px" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useItinerary } from "@/composables/useItinerary";
import TimelineDestinatonSection from "../trip/TimelineDestinatonSection.vue";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

const { getItineraryById, itinerary } = useItinerary();

const active = ref(0);
const tabs = ref([]);
const tripDetail = ref(null);
const loadingItinerary = ref(false);

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  trip: { type: Object, default: null },
});

const emit = defineEmits(["update:modelValue"]);
const localShow = ref(props.modelValue);

watch(
  () => props.trip,
  async (newVal) => {
    if (!newVal) {
      tripDetail.value = null;
      tabs.value = [];
      active.value = 0;
      loadingItinerary.value = false;
      return;
    }

    loadingItinerary.value = true;
    tripDetail.value = null;
    tabs.value = [];
    active.value = 0;

    const id = newVal.uuid;

    try {
      await getItineraryById(id);

      if (itinerary.value) {
        const formatted = itinerary.value;
        formatted.start_date = formatted.start_date?.split("T")[0];
        formatted.end_date = formatted.end_date?.split("T")[0];

        tripDetail.value = formatted;

        if (tripDetail.value.days?.length) {
          active.value = 0;
        }
      }
    } catch (err) {
      const storedTrip = localStorage.getItem("tripResponse");
      if (storedTrip) {
        tripDetail.value = JSON.parse(storedTrip);
        if (tripDetail.value.days?.length) {
          active.value = 0;
        }
      }
    }

    if (tripDetail.value?.days?.length) {
      tabs.value = tripDetail.value.days.map((d) => ({ label: d.day }));
    }

    loadingItinerary.value = false;
  },
  { immediate: true }
);

watch(
  () => props.modelValue,
  (val) => {
    localShow.value = val;
  }
);

watch(localShow, (val) => {
  emit("update:modelValue", val);
});

const filteredItems = computed(() => {
  if (loadingItinerary.value) return [];
  if (!tripDetail.value?.days?.length) return [];
  return tripDetail.value.days[active.value]?.items || [];
});

function formatNumber(num) {
  return new Intl.NumberFormat("id-ID").format(Number(num));
}

function formatDateRange(start, end) {
  const s = new Date(start);
  const e = new Date(end);

  return `${s.getDate()} ${monthName(
    s
  )} ${s.getFullYear()} - ${e.getDate()} ${monthName(e)} ${e.getFullYear()}`;
}

function monthName(date) {
  return [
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
  ][date.getMonth()];
}
</script>
