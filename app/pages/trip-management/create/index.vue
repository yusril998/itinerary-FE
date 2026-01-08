<template>
  <section v-if="trip" class="grid grid-cols-1 md:grid-cols-2 gap-7">
    <div class="absolute top-5 right-5 inline md:hidden" ref="actionTriggerRef">
      <UiIcon
        :icon="MoreVerticalIcon"
        size="24"
        class="text-on-surface-variant"
        @click="toggleActionMenu"
      />

      <div
        ref="actionMenuRef"
        v-if="showActionMenu"
        class="mt-2 w-36 bg-white shadow-lg rounded-xl shadow-mobile overflow-hidden animate-fadeIn z-50 absolute right-0 text-sm"
      >
        <button
          class="w-full text-left px-4 py-3 hover:bg-gray-100 text-sm flex items-center gap-2"
          @click="handleRegenerate"
        >
          Regenerate
        </button>

        <button
          class="w-full text-left px-4 py-3 hover:bg-gray-100 text-sm flex items-center gap-2"
          @click="handleSave"
        >
          Save Itinerary
        </button>
      </div>
    </div>
    <div>
      <div class="mb-5 mt-1 gap-3 hidden md:flex">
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

      <div class="w-full h-40 md:hidden inline">
        <Map :locations="mapLocations" :expanded="isMapExpanded" />
      </div>

      <div class="md:flex items-center justify-between mb-5">
        <div class="space-y-2">
          <h1 class="font-bold text-xl md:text-[28px] mb-4">
            {{ trip.trip_name }}
          </h1>
          <div class="md:flex gap-6 text-sm md:text-base">
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="Calendar01Icon"
                size="24"
                class="text-on-surface-variant"
              />
              {{ formatDateRange(trip.start_date, trip.end_date) }}
            </span>
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="LocationUser02Icon"
                size="24"
                class="text-on-surface-variant"
              />
              {{ trip.who }} {{ trip.who === "1" ? "Traveler" : "Travelers" }}
            </span>
            <span class="text-on-surface-variant flex gap-2 items-center">
              <UiIcon
                :icon="Money02Icon"
                size="24"
                class="text-on-surface-variant"
              />
              Rp{{ formatNumber(trip.suggest_budget) }}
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
        ref="timelineRef"
        v-if="filteredItems.length"
        :items="filteredItems"
        :trip="trip"
        @open-direction="handleOpenDirection"
      />
      <p v-else class="text-on-surface-variant text-center mt-5">
        No items found for this category.
      </p>

      <UiButton
        button-type="white"
        :icon="PlusSignIcon"
        :icon-position="'left'"
        text="Add itinerary"
        customClass="w-auto mt-5"
        @click="openModalAddItinerary = true"
      />
    </div>

    <PageTripModalAddItinerary
      v-model="openModalAddItinerary"
      :trip="trip"
      :activeDayIndex="active"
      @add-itinerary="handleAddItinerary"
    />

    <div
      class="fixed top-[86px] right-0 transition-all duration-300 ease-in-out"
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

    <PageTripModalGenerateItinerary
      v-show="openModalGenerate"
      v-model="openModalGenerate"
      :isLoadingDone="isGenerateDone"
      @budgetTight="handleBudgetTight"
      @doneGenerate="handleGenerateDone"
    />

    <PageTripCreateModalBudgetTight
      v-model="openBudgetTightModal"
      @confirm-close="confirmClose"
      @cancel-close="cancelClose"
    />
  </section>

  <div v-else class="text-center py-20">
    <p class="text-on-surface-variant">No trip data found.</p>
  </div>
</template>

<script setup>
import { onMounted, ref, computed, watch, onBeforeUnmount } from "vue";
import Category from "../category.vue";
import TimelineDestinatonSection from "../../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "~/components/page/trip/Map.vue";
import { formatNumber } from "@/utils/format";
import { useItinerary } from "@/composables/useItinerary";
import { useRouter } from "vue-router";
import { useToastStore } from "~/stores/toast";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
const { tryGenerate } = useTripForm();

import {
  Bookmark01Icon,
  SparklesIcon,
  Calendar01Icon,
  Money02Icon,
  LocationUser02Icon,
  PlusSignIcon,
  MoreVerticalIcon,
} from "@hugeicons/core-free-icons";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Detail Itinerary",
  backLink: "/trip-management",
});

const active = ref(0);
const trip = ref(null);
const tabs = ref([]);
const activeCategory = ref("Itinerary");
const { saveItinerary, loading, isSuccess } = useItinerary();
const router = useRouter();
const toastStore = useToastStore();
const isSubmitting = ref(false);
const openModalGenerate = ref(false);
const isGenerateDone = ref(false);
const openModalAddItinerary = ref(false);
const { generateTrip } = useGenerateItinerary();
const itineraryActiveTab = useState("itineraryActiveTab", () => "");
const timelineRef = ref(null);
const showActionMenu = ref(false);
const actionMenuRef = ref(null);
const actionTriggerRef = ref(null);
const openBudgetTightModal = ref(false);
const isMapExpanded = ref(false);
const mapRef = ref(null);

const mapLocations = computed(() => {
  if (!trip.value?.days?.length) return [];

  return trip.value.days.flatMap((day) =>
    (day.items || [])
      .filter((item) => item.lat && item.lon)
      .map((item) => ({
        title: item.title,
        lat: Number(item.lat),
        lon: Number(item.lon),
        address: item.address,
        category: item.category,
      }))
  );
});

watch(
  trip,
  (newTrip) => {
    if (newTrip) {
      localStorage.setItem("tripResponse", JSON.stringify(newTrip));
    }
  },
  { deep: true }
);

watch(active, (newIndex) => {
  if (trip.value?.days?.[newIndex]) {
    const selectedDate = trip.value.days[newIndex].date;
    itineraryActiveTab.value = selectedDate?.split("T")[0];
  }
});

const handleOpenDirection = (item) => {
  const index = mapLocations.value.findIndex(
    (loc) =>
      Number(loc.lat) === Number(item.lat) &&
      Number(loc.lon) === Number(item.lon)
  );

  if (index !== -1) {
    isMapExpanded.value = true;
    mapRef.value?.openRouteByIndex(index);
  }
};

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

const toggleActionMenu = () => {
  showActionMenu.value = !showActionMenu.value;
};

const handleClickOutside = (event) => {
  const menu = actionMenuRef.value;
  const trigger = actionTriggerRef.value;

  if (!menu || !trigger) return;

  const clickedInsideMenu = menu.contains(event.target);
  const clickedTrigger = trigger.contains(event.target);

  if (!clickedInsideMenu && !clickedTrigger) {
    showActionMenu.value = false;
  }
};

const handleBudgetTight = () => {
  openModalGenerate.value = false;
  openBudgetTightModal.value = true;
};

const handleGenerateDone = () => {
  isGenerateDone.value = true;
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

const handleRegenerate = async () => {
  isSubmitting.value = true;
  openModalGenerate.value = true;
  isGenerateDone.value = false;

  const storedPayload = localStorage.getItem("tripPayload");
  if (!storedPayload) return;

  const payload = JSON.parse(storedPayload);

  await tryGenerate(payload, isSubmitting, (eventName, value) => {
    if (eventName === "budgetTight") {
      handleBudgetTight(value);
    }

    if (eventName === "doneGenerate") {
      handleGenerateDone();
    }

    if (eventName === "openGenerate") {
      openModalGenerate.value = true;
      isGenerateDone.value = false;
    }
  });
};

const handleAddItinerary = ({ recommendation, category }) => {
  if (!recommendation || !trip.value) return;

  const targetDay = trip.value.days?.[active.value || 0];
  if (!targetDay) return;

  const newItem = {
    address: recommendation.address,
    address_detail: recommendation.address,
    category,
    cost_estimate: recommendation.cost_estimate || 0,
    distance_km: "0",
    google_maps_url: `https://www.google.com/maps?q=${encodeURIComponent(
      recommendation.name + " " + recommendation.address
    )}`,
    lat: "0",
    lon: "0",
    name: recommendation.name,
    notes: "-",
    photo: "",
    time: "",
    title: recommendation.name,
    uuid: crypto.randomUUID(),
  };

  targetDay.items = [...(targetDay.items || []), newItem];

  localStorage.setItem("tripResponse", JSON.stringify(trip.value));

  toastStore.handleShowToast({
    isShow: true,
    message: `${recommendation.name} added to itinerary.`,
    type: "success",
    timer: 2500,
  });

  setTimeout(() => {
    timelineRef.value?.openEdit(newItem);
  }, 250);
};

onMounted(() => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (storedTrip) {
    trip.value = JSON.parse(storedTrip);
    tabs.value = trip.value.days.map((d) => ({ label: d.day }));
    const defaultDate = trip.value.days[0].date;
    itineraryActiveTab.value = defaultDate;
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

const filteredItems = computed(() => {
  if (!trip.value?.days?.length) return [];
  const items = trip.value.days[active.value].items || [];
  if (activeCategory.value === "Itinerary") return items;
  return items.filter((item) => item.category === activeCategory.value);
});
</script>
