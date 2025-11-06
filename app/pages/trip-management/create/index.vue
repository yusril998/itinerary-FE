<template>
  <section v-if="trip" class="grid grid-cols-2 gap-7 relative">
    <div>
      <div class="mb-5 flex mt-1 gap-3">
        <UiButton
          :loading="isSubmitting"
          button-type="black"
          :icon="SparklesIcon"
          :icon-position="'left'"
          text="Regenerate"
          customClass="w-40"
          @click="handleRegenerate"
        />
        <span
          :class="[
            'py-3 px-4 rounded-full border text-sm cursor-pointer transition bg-primary text-white border-primary flex gap-2 items-center',
          ]"
          @click="handleSave"
        >
          <UiIcon :icon="Bookmark01Icon" size="20" class="text-white" />
          {{ loading ? "Saving..." : "Save Itinerary" }}
        </span>
      </div>
      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <h1 class="font-bold text-[28px] mb-4">{{ trip.trip_name }}</h1>
          <div class="flex gap-6">
            <span
              class="text-base text-on-surface-variant flex gap-2 items-center"
            >
              <UiIcon
                :icon="Calendar01Icon"
                size="24"
                class="text-on-surface-variant"
              />
              {{ formatDateRange(trip.start_date, trip.end_date) }}
            </span>
            <span
              class="text-base text-on-surface-variant flex gap-2 items-center"
            >
              <UiIcon
                :icon="LocationUser02Icon"
                size="24"
                class="text-on-surface-variant"
              />
              {{ trip.who }} Traveler
            </span>
            <span
              class="text-base text-on-surface-variant flex gap-2 items-center"
            >
              <UiIcon
                :icon="Money02Icon"
                size="24"
                class="text-on-surface-variant"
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
      />
      <p v-else class="text-on-surface-variant text-center mt-5">
        No items found for this category.
      </p>

      <UiButton
        button-type="white"
        :icon="PlusSignIcon"
        :icon-position="'left'"
        text="Add itinerary"
        customClass="w-44 mt-5"
        @click="openModalAddItinerary = true"
      />
    </div>

    <UiModal
      v-model="openModalAddItinerary"
      title="Add Itinerary"
      :isFooter="false"
    >
      <div class="px-8 pb-8 space-y-5 min-w-2xl">
        <Category
          :categories="getCategoriesModal"
          v-model:activeCategory="activeCategoryModal"
        />

        <div class="flex gap-3">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search itinerary location..."
            class="flex-1 border border-outline rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            @keyup.enter="handleSearchRecommendation"
          />
        </div>

        <div
          v-if="searchResults.length"
          class="space-y-2 max-h-64 overflow-y-auto"
        >
          <div
            v-for="(item, index) in searchResults"
            :key="item.uuid"
            @click="selectedRecommendation = item"
            :class="[
              'p-3 border rounded-lg cursor-pointer transition',
              selectedRecommendation?.uuid === item.uuid
                ? 'border-primary bg-primary text-white'
                : 'border-outline hover:border-primary',
            ]"
          >
            <p class="font-medium">{{ item.name }}</p>
            <p class="text-sm opacity-80">{{ item.address }}</p>
            <p class="text-xs opacity-70">{{ item.cost }}</p>
          </div>
        </div>

        <div v-else-if="isSearching" class="text-on-surface-variant">
          Searching recommendations...
        </div>
        <div
          v-else-if="!isSearching && searchQuery && !searchResults.length"
          class="text-on-surface-variant"
        >
          No results found.
        </div>

        <div class="pt-4 flex justify-center">
          <UiButton
            :disabled="!selectedRecommendation"
            button-type="black"
            text="Add to itinerary"
            @click="handleAddItinerary"
          />
        </div>
      </div>
    </UiModal>

    <div class="fixed top-[86px] h-fit right-0">
      <Map :locations="locations" />
    </div>

    <PageTripModalGenerateItinerary
      v-show="openModalGenerate"
      v-model="openModalGenerate"
      :isLoadingDone="isGenerateDone"
    />
  </section>

  <div v-else class="text-center py-20">
    <p class="text-on-surface-variant">No trip data found.</p>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch } from "vue";
import Category from "../category.vue";
import TimelineDestinatonSection from "../../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "~/components/page/trip/Map.vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "@/composables/useItinerary";
import { useRouter } from "vue-router";
import { useToastStore } from "~/stores/toast";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";

import {
  Bookmark01Icon,
  SparklesIcon,
  Calendar01Icon,
  Money02Icon,
  LocationUser02Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Detail Itinerary",
});

const active = ref(0);
const trip = ref(null);
const tabs = ref([]);
const activeCategory = ref("Itinerary");
const activeCategoryModal = ref("akomodasi");
const { saveItinerary, loading, isSuccess, isError } = useItinerary();
const router = useRouter();
const toastStore = useToastStore();
const locations = ref([]);
const isSubmitting = ref(false);
const openModalGenerate = ref(false);
const isGenerateDone = ref(false);
const openModalAddItinerary = ref(false);
const searchQuery = ref("");
const isSearching = ref(false);
const searchResults = ref([]);
const selectedRecommendation = ref(null);
const { generateTrip, searchRecommendation } = useGenerateItinerary();

watch(
  trip,
  (newTrip) => {
    if (newTrip) {
      localStorage.setItem("tripResponse", JSON.stringify(newTrip));
    }
  },
  { deep: true }
);

const handleSave = async () => {
  await saveItinerary();
  if (isSuccess.value) {
    router.push("/trip-management");
  } else {
    toastStore.handleShowToast({
      isShow: true,
      message: "Failed to save itinerary",
      type: "error",
      timer: 3000,
    });
  }
};

const handleRegenerate = async () => {
  const storedPayload = localStorage.getItem("tripPayload");
  if (!storedPayload) {
    toastStore.handleShowToast({
      isShow: true,
      message: "No trip payload found to regenerate",
      type: "error",
      timer: 3000,
    });
    return;
  }

  try {
    isSubmitting.value = true;
    openModalGenerate.value = true;
    isGenerateDone.value = false;

    const payload = JSON.parse(storedPayload);
    const res = await generateTrip(payload);
    const tripData = res?.data ?? res;

    trip.value = tripData;
    isGenerateDone.value = true;

    setTimeout(() => {
      openModalGenerate.value = false;
    }, 1200);
  } catch (error) {
    console.error(error);
    toastStore.handleShowToast({
      isShow: true,
      message: "Failed to regenerate itinerary",
      type: "error",
      timer: 3000,
    });
  } finally {
    isSubmitting.value = false;
  }
};

const handleSearchRecommendation = async () => {
  if (!searchQuery.value) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Please enter a location name.",
      type: "warning",
      timer: 2000,
    });
    return;
  }

  try {
    isSearching.value = true;
    searchResults.value = [];

    const res = await searchRecommendation(searchQuery.value);
    searchResults.value = res?.data ?? res ?? [];

    if (!searchResults.value.length) {
      toastStore.handleShowToast({
        isShow: true,
        message: "No recommendations found.",
        type: "info",
        timer: 2500,
      });
    }
  } catch (err) {
    console.error(err);
  } finally {
    isSearching.value = false;
  }
};

const handleAddItinerary = () => {
  if (!selectedRecommendation.value || !trip.value) return;

  const targetDay = trip.value.days?.[active.value || 0];
  if (!targetDay) return;

  const newItem = {
    day_id: targetDay.items?.[0]?.day_id || crypto.randomUUID(),
    name: selectedRecommendation.value.name,
    title: selectedRecommendation.value.name,
    category: activeCategoryModal.value,
    address: selectedRecommendation.value.address,
    cost_estimate:
      parseInt(selectedRecommendation.value.cost.replace(/[^\d]/g, "")) || 0,
    google_maps_url: `https://www.google.com/maps?q=${encodeURIComponent(
      selectedRecommendation.value.name +
        " " +
        selectedRecommendation.value.address
    )}`,
    lat: 0,
    lon: 0,
    notes: "-",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  targetDay.items = [...(targetDay.items || []), newItem];

  toastStore.handleShowToast({
    isShow: true,
    message: `${selectedRecommendation.value.name} added to itinerary.`,
    type: "success",
    timer: 2500,
  });

  openModalAddItinerary.value = false;
  selectedRecommendation.value = null;
  searchResults.value = [];
  searchQuery.value = "";
};

onMounted(() => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (storedTrip) {
    trip.value = JSON.parse(storedTrip);
    tabs.value = trip.value.days.map((d) => ({ label: d.day }));

    locations.value = trip.value.days.flatMap((day) =>
      day.items.map((item) => ({
        title: item.title,
        lat: item.lat,
        lon: item.lon,
        address: item.address,
      }))
    );
  }
});

const formatDateRange = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const options = { day: "2-digit", month: "long" };
  return `${startDate.toLocaleDateString(
    "en-GB",
    options
  )} - ${endDate.toLocaleDateString("en-GB", options)}`;
};

const getCategories = () => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value].items || [];
  const unique = [...new Set(items.map((item) => item.category))];
  return ["Itinerary", ...unique];
};

const getCategoriesModal = [
  "akomodasi",
  "transportasi",
  "tempat wisata",
  "makanan",
];

const filteredItems = computed(() => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value].items || [];
  if (activeCategory.value === "Itinerary") return items;
  return items.filter((item) => item.category === activeCategory.value);
});
</script>
