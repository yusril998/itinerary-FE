<template>
  <section v-if="trip" class="grid grid-cols-1 md:grid-cols-2 gap-7">
    <div class="absolute top-5 right-5 inline md:hidden">
      <UiIcon
        :icon="PencilEdit02Icon"
        size="24"
        class="text-on-surface-variant"
        @click="handleUpdate"
      />
    </div>
    <div>
      <div class="mb-5 hidden md:flex items-center justify-start mt-1">
        <button
          class="py-3 px-4 rounded-full border border-on-surface text-sm transition flex gap-2 font-semibold"
          @click="handleUpdate"
          :class="
            !isChanged || loading
              ? 'opacity-50 cursor-not-allowed'
              : 'cursor-pointer'
          "
          :disabled="!isChanged || loading"
        >
          <UiIcon
            :icon="Edit02Icon"
            size="20"
            class="text-on-surface-variant"
            @click="handleUpdate"
          />
          {{ loading ? "Saving..." : "Edit Itinerary" }}
        </button>
      </div>

      <div
        class="w-full h-40 md:hidden block mt-3 mb-5 rounded-[10px] overflow-hidden"
      >
        <Map :locations="mapLocations" />
      </div>

      <div class="flex items-center justify-between mb-3">
        <div class="space-y-2">
          <h1 class="font-bold text-xl md:text-[28px] mb-3">
            {{ trip.trip_name }}
          </h1>
          <div class="md:flex gap-6 text-sm md:text-base space-y-2">
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="Calendar01Icon"
                class="text-on-surface-variant w-5 h-5 md:w-6 md:h-6"
              />
              {{ formatDateRange(trip.start_date, trip.end_date) }}
            </span>
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="LocationUser02Icon"
                class="text-on-surface-variant w-5 h-5 md:w-6 md:h-6"
              />
              {{ trip.who }} {{ trip.who === "1" ? "Traveler" : "Travelers" }}
            </span>
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="Money02Icon"
                class="text-on-surface-variant w-5 h-5 md:w-6 md:h-6"
              />
              Rp{{ formatNumber(trip.budget) }}
            </span>
          </div>
        </div>
      </div>

      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
        <Category
          :categories="getCategories()"
          v-model:activeCategory="activeCategory"
        />
      </div>

      <TimelineDestinatonSection
        v-if="filteredItems.length"
        :items="filteredItems"
        :trip="trip.value"
        @open-direction="handleOpenDirection"
      />
      <p v-else class="text-on-surface-variant text-center mt-5">
        No items found for this category.
      </p>
    </div>

    <div
      class="fixed top-[86px] right-0 transition-all duration-300 ease-in-out hidden md:inline"
      :class="isMapExpanded ? 'w-[100vw]' : 'w-[42vw]'"
    >
      <Map
        ref="mapRef"
        :locations="mapLocations"
        :expanded="isMapExpanded"
        @expand="isMapExpanded = true"
        @collapse="isMapExpanded = false"
      />
    </div>
  </section>

  <div v-else class="text-center py-20">
    <p class="text-on-surface-variant">No trip data found.</p>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from "vue";
import Category from "./category.vue";
import TimelineDestinatonSection from "../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "~/components/page/trip/Map.vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "@/composables/useItinerary";
import { useRouter, useRoute } from "vue-router";
import { useToastStore } from "~/stores/toast";

import {
  Calendar01Icon,
  Money02Icon,
  LocationUser02Icon,
  PencilEdit02Icon,
  Edit02Icon,
} from "@hugeicons/core-free-icons";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Detail Itinerary",
  backLink: "/trip-management",
});

const active = ref(0);
const trip = ref(null);
const originalTrip = ref(null);
const tabs = ref([]);
const activeCategory = ref("Itinerary");
const loading = ref(false);
const itineraryActiveTab = useState("itineraryActiveTab", () => "");
const isMapExpanded = ref(false);
const { getItineraryById, updateItinerary, itinerary } = useItinerary();
const toastStore = useToastStore();
const router = useRouter();
const route = useRoute();
const mapRef = ref(null);

watch(
  trip,
  (val) => {
    if (val) {
      localStorage.setItem("tripResponse", JSON.stringify(val));
    }
  },
  { deep: true }
);

watch(
  () => trip.value,
  (val) => {
    if (val?.days?.length) {
      itineraryActiveTab.value = val.days[0].date.split("T")[0];
    }
  },
  { immediate: true }
);

watch(active, (newIndex) => {
  if (trip.value?.days?.[newIndex]) {
    const selectedDate = trip.value.days[newIndex].date;
    itineraryActiveTab.value = selectedDate?.split("T")[0];
  } else {
    itineraryActiveTab.value = trip.value.days[0].date;
  }
});

const handleOpenDirection = (item) => {
  router.push(`/trip-management/direction/${item.uuid}`);
};

const formatDateRange = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const options = { day: "2-digit", month: "long" };
  return `${startDate.toLocaleDateString(
    "en-GB",
    options
  )} - ${endDate.toLocaleDateString("en-GB", options)}`;
};

onMounted(async () => {
  const id = route.params.id;

  try {
    await getItineraryById(id);

    if (itinerary.value) {
      const formatted = itinerary.value;

      formatted.start_date = formatted.start_date?.split("T")[0];
      formatted.end_date = formatted.end_date?.split("T")[0];

      trip.value = formatted;
      const defaultDate = trip.value.days[0].date;
      itineraryActiveTab.value = defaultDate?.split("T")[0];

      originalTrip.value = JSON.parse(JSON.stringify(formatted));
      localStorage.setItem("tripResponse", JSON.stringify(formatted));
    }
  } catch (err) {
    const storedTrip = localStorage.getItem("tripResponse");
    if (storedTrip) {
      trip.value = JSON.parse(storedTrip);
      originalTrip.value = JSON.parse(storedTrip);
    }
  }

  if (trip.value?.days?.length) {
    tabs.value = trip.value.days.map((d) => ({ label: d.day }));
  }
});

const handleUpdate = async () => {
  const id = route.params.id;
  if (!trip.value) return;
  loading.value = true;
  try {
    await updateItinerary(id, trip.value);
    toastStore.handleShowToast({
      isShow: true,
      message: "Itinerary has succesfully updated",
      timer: 3000,
      type: "success",
    });

    originalTrip.value = JSON.parse(JSON.stringify(trip.value));

    localStorage.removeItem("tripResponse");
    router.push("/trip-management");
  } catch (e) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Fail to update itinerary",
      timer: 3000,
      type: "error",
    });
  } finally {
    loading.value = false;
  }
};

const isChanged = computed(() => {
  if (!trip.value || !originalTrip.value) return false;
  return JSON.stringify(trip.value) !== JSON.stringify(originalTrip.value);
});

const getCategories = () => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value]?.items || [];
  const unique = [...new Set(items.map((item) => item.category))];
  return ["Itinerary", ...unique];
};

const filteredItems = computed(() => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value]?.items || [];
  if (activeCategory.value === "Itinerary") return items;
  return items.filter((item) => item.category === activeCategory.value);
});

const mapLocations = computed(() => {
  if (!trip.value?.days?.length) return [];
  return trip.value.days.flatMap((day) =>
    (day.items || []).map((item) => ({
      title: item.title,
      lat: item.lat,
      lon: item.lon,
      address: item.address,
      category: item.category,
    }))
  );
});
</script>
