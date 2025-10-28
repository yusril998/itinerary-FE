<template>
  <section v-if="trip" class="grid grid-cols-2 gap-7">
    <div>
      <div class="mb-5 text-right mt-1">
        <span
          :class="[
            'py-2 px-4 rounded-full border text-sm cursor-pointer transition bg-primary text-white border-primary',
          ]"
          @click="handleSave"
        >
          {{ loading ? "Saving..." : "Save Itinerary" }}
        </span>
      </div>
      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <h1 class="heading-s font-bold text-xl">{{ trip.trip_name }}</h1>
          <span class="text-sm text-on-surface-variant">
            {{ formatDateRange(trip.start_date, trip.end_date) }}
          </span>
        </div>
        <div class="space-y-2 text-right">
          <h1 class="heading-s font-bold text-xl">
            Rp{{ formatNumber(trip.budget) }}
          </h1>
          <span class="text-sm text-on-surface-variant">
            Cost in IDR (Rp)
          </span>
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
      />
      <p v-else class="text-on-surface-variant text-center mt-5">
        No items found for this category.
      </p>
    </div>

    <div class="sticky top-0 h-fit">
      <Map :locations="locations" />
    </div>
  </section>

  <div v-else class="text-center py-20">
    <p class="text-on-surface-variant">No trip data found.</p>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import Category from "../category.vue";
import TimelineDestinatonSection from "../../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "../../../components/ui/Map.vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "@/composables/useItinerary";
import { useRouter } from "vue-router";
import { useToastStore } from "~/stores/toast";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Itinerary",
});

const active = ref(0);
const trip = ref(null);
const tabs = ref([]);
const activeCategory = ref("All categories");
const { saveItinerary, loading, isSuccess, isError, errorMessage } =
  useItinerary();
const router = useRouter();
const toastStore = useToastStore();
const locations = ref([]);

const handleSave = async () => {
  await saveItinerary();
  if (isSuccess.value) {
    router.push("/trip-management");
  } else if (isError.value) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Failed to save itinerary",
      type: "error",
      timer: 3000,
    });
  }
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

onMounted(() => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (storedTrip) {
    trip.value = JSON.parse(storedTrip);
    tabs.value = trip.value.days.map((d) => ({ label: d.day }));

    const allLocations = trip.value.days.flatMap((day) =>
      day.items.map((item) => ({
        title: item.title,
        lat: item.lat,
        lon: item.lon,
        address: item.address,
      }))
    );

    locations.value = allLocations;
  }
});

const getCategories = () => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value].items || [];
  const unique = [...new Set(items.map((item) => item.category))];
  return ["All categories", ...unique];
};

const filteredItems = computed(() => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value].items || [];

  if (activeCategory.value === "All categories") return items;

  return items.filter((item) => item.category === activeCategory.value);
});
</script>
