<template>
  <PageTripModal
    v-model="localShow"
    :title="'Trip Summary'"
    :isHeader="true"
    :isFooter="false"
    :width-class="`
      w-full md:w-[720px] lg:w-[840px]
      max-h-screen 
      h-screen md:h-auto
      overflow-y-auto 
      rounded-2xl 
    `"
    @closeModal="handleClose"
  >
    <div v-if="trip" class="px-8 pb-8">
      <div class="md:flex items-center justify-between mb-3">
        <div class="space-y-2">
          <h1 class="font-bold text-xl mb-3">
            {{ trip.trip_name }}
          </h1>

          <div class="md:flex gap-6 text-sm md:text-base">
            <span class="text-on-surface-variant flex gap-2 items-center">
              {{ formatDateRange(trip.start_date, trip.end_date) }}
            </span>
          </div>
        </div>
        <div class="space-y-2 mt-3 md:mt-0">
          <div class="text-sm md:text-base">
            <div class="font-bold text-sm md:text-xl mb-3">
              Rp{{ formatNumber(trip.budget) }}
            </div>

            <div
              class="text-on-surface-variant gap-2 items-center md:text-right"
            >
              Cost in IDR (Rp)
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
      </div>

      <div
        class="md:max-h-[400px] overflow-auto"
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

      <div class="mt-5 flex justify-end">
        <UiButton
          button-type="black"
          :icon="ArrowRight02Icon"
          :icon-position="'right'"
          text="See Details"
          customClass="w-full md:w-40"
          @click="$router.push(`/trip-management/${trip.uuid}`)"
        />
      </div>
    </div>
  </PageTripModal>
</template>

<script setup>
import { ref, watch } from "vue";
import { useItinerary } from "@/composables/useItinerary";
import TimelineDestinatonSection from "../trip/TimelineDestinatonSection.vue";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

const { getItineraryById, itinerary } = useItinerary();

const active = ref(0);
const tabs = ref([]);
const tripDetail = ref(null);
const loadingItinerary = ref(true);

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  trip: { type: Object, default: null },
});

const emit = defineEmits(["update:modelValue"]);

const localShow = ref(props.modelValue);

onMounted(async () => {
  const id = props.trip.uuid;

  try {
    await getItineraryById(id);

    if (itinerary.value) {
      const formatted = itinerary.value;
      formatted.start_date = formatted.start_date?.split("T")[0];
      formatted.end_date = formatted.end_date?.split("T")[0];

      tripDetail.value = formatted;

      if (tripDetail.value.days.length) {
        active.value = 0;
      }
    }
  } catch (err) {
    const storedTrip = localStorage.getItem("tripResponse");
    if (storedTrip) {
      tripDetail.value = JSON.parse(storedTrip);

      if (tripDetail.value.days.length) {
        active.value = 0;
      }
    }
  }

  if (tripDetail.value?.days?.length) {
    tabs.value = tripDetail.value.days.map((d) => ({ label: d.day }));
  }

  loadingItinerary.value = false;
});

watch(
  () => props.trip,
  async (newVal) => {
    if (!newVal) return;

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

        if (tripDetail.value.days.length) {
          active.value = 0;
        }
      }
    } catch (err) {
      const storedTrip = localStorage.getItem("tripResponse");
      if (storedTrip) {
        tripDetail.value = JSON.parse(storedTrip);
        if (tripDetail.value.days.length) {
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

  const items = tripDetail.value.days[active.value]?.items || [];
  return items;
});

const handleClose = () => {
  localShow.value = false;
};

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
