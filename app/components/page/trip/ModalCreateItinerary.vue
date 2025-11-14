<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    title="Create New Trip"
    :close-on-outside-click="false"
    :auto-close="false"
    :width-class="`
      w-[min(100vw-32px,700px)]
      md:w-[720px]
      lg:w-[840px]
      max-h-[90vh]
      overflow-y-visible
      rounded-2xl
    `"
    @closeModal="handleCloseAttempt"
  >
    <div class="px-5 md:px-8 pb-6 sm:pb-8 h-1 w-full flex gap-1">
      <div
        class="h-[4px] w-1/3 rounded-full"
        :class="stepTab >= 1 ? 'bg-on-surface' : ''"
      ></div>
      <div
        class="h-[4px] w-1/3 rounded-full"
        :class="stepTab >= 2 ? 'bg-on-surface' : 'bg-outline'"
      ></div>
      <div
        class="h-[4px] w-1/3 rounded-full"
        :class="stepTab >= 3 ? 'bg-on-surface' : 'bg-outline'"
      ></div>
    </div>
    <div class="px-5 md:px-8 pb-6 sm:pb-8">
      <div v-if="stepTab === 1" class="space-y-3">
        <UiInput
          v-model="tripName"
          label="Trip name"
          placeholder="Give your trip a name..."
          :error="errors.tripName"
        />

        <UiDropdown
          v-model="destination"
          :options="filteredCitiesDest"
          label="Destination"
          placeholder="Search city..."
          :searchable="true"
          :error="errors.destination"
          :loading="isLoadingCitiesDest"
          @search="filterCitiesDest"
        />

        <UiDropdown
          v-model="departure"
          :options="filteredCities"
          label="From"
          placeholder="You depart from?"
          :searchable="true"
          :error="errors.departure"
          @search="filterCities"
          class="mb-5"
          :loading="isLoadingCities"
        />

        <PageTripStartingPointDropdown
          v-model="startingPoint"
          :options="filteredStartingPoints"
          label="Starting Point"
          placeholder="Select a starting point..."
          :searchable="true"
          :loading="isLoadingStartingPoints"
          :error="errors.startingPoint"
          @search="filterStartingPoints"
        />
        <div class="text-xs text-on-surface-variant mt-1 flex gap-1">
          <UiIcon
            :icon="InformationCircleIcon"
            size="16"
            class="text-on-surface-variant"
          />
          Your house, the hotel where you’re staying, the station, the airport,
          etc.
        </div>
      </div>

      <div v-if="stepTab === 2" class="space-y-5">
        <div class="grid grid-cols-2 gap-5">
          <UiDropdown
            v-model="single"
            :options="travelerlist"
            :searchable="false"
            label="How many traveler"
            placeholder="Choose how many traveler"
            :error="errors.who"
          />

          <UiDropdown
            v-model="destinationInADay"
            :options="destinationDaylist"
            :searchable="false"
            label="Destinations in one day"
            placeholder="Choose destinations in one day"
            :error="errors.destinationInADay"
          />

          <UiDropdown
            v-model="eatInADay"
            :options="eatDaylist"
            :searchable="false"
            label="Eat in one day"
            placeholder="Choose eat in one day"
            :error="errors.eatInADay"
          />

          <UiInput
            v-model="budget"
            label="Budget"
            :prefix="'Rp'"
            type="number"
            inputmode="numeric"
            placeholder="0"
            :error="errors.budget"
          />
        </div>
        <div
          class="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-end gap-3 md:gap-4"
        >
          <UiInputDate
            v-model="startDate"
            label="Start date"
            class="w-full"
            :error="errors.startDate"
          />

          <div
            class="hidden md:flex items-center justify-center self-center mt-8"
          >
            <UiIcon
              :icon="ArrowRight02Icon"
              size="24"
              class="text-on-surface-variant"
            />
          </div>

          <UiInputDate
            v-model="endDate"
            label="End date"
            class="w-full"
            :error="errors.endDate"
          />
        </div>
      </div>

      <div v-if="stepTab === 3">
        <div class="text-xl font-semibold mb-1">Whats your travel vibe?</div>
        <div class="text-on-surface-variant mb-5">Select one or more</div>
        <div class="flex gap-3 flex-wrap">
          <span
            v-for="(vibe, i) in vibeOptions"
            :key="i"
            @click="toggleVibe(vibe)"
            class="p-[6px] rounded-full border flex gap-2 items-center pr-4 cursor-pointer transition-colors duration-200"
            :class="[
              selectedVibes.includes(vibe)
                ? 'border-orange-500 bg-orange-50 text-orange-700'
                : 'border-gray-300 text-on-surface',
            ]"
          >
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center"
              :class="[
                selectedVibes.includes(vibe)
                  ? 'bg-orange-500 text-white'
                  : 'bg-outline text-on-surface-variant',
              ]"
            >
              <UiIcon
                :icon="BrushIcon"
                size="20"
                v-if="vibe === 'Artistic inspiration'"
              />
              <UiIcon
                :icon="TorriGateIcon"
                size="20"
                v-if="vibe === 'Cultural exploration'"
              />
              <UiIcon
                :icon="Dish02Icon"
                size="20"
                v-if="vibe === 'Culinary delights'"
              />
              <UiIcon
                :icon="BorobudurIcon"
                size="20"
                v-if="vibe === 'Historical journey'"
              />
              <UiIcon
                :icon="Store03Icon"
                size="20"
                v-if="vibe === 'Local markets'"
              />
              <UiIcon
                :icon="MusicNote03Icon"
                size="20"
                v-if="vibe === 'Music & dance'"
              />
              <UiIcon
                :icon="BeachIcon"
                size="20"
                v-if="vibe === 'Scenic views'"
              />
              <UiIcon
                :icon="NaturalFoodIcon"
                size="20"
                v-if="vibe === 'Nature adventure'"
              />
              <UiIcon
                :icon="UserLove01Icon"
                size="20"
                v-if="vibe === 'Spiritual retreat'"
              />
              <UiIcon
                :icon="MagicWand01Icon"
                size="20"
                v-if="vibe === 'Traditional crafts'"
              />
            </div>
            {{ vibe }}
          </span>
        </div>
      </div>

      <div class="mt-2 flex md:hidden items-center justify-center">
        <UiIcon
          :icon="ArrowRight02Icon"
          size="20"
          class="text-on-surface-variant"
        />
      </div>

      <div class="flex justify-between mt-8">
        <div v-if="stepTab >= 2">
          <UiButton
            button-type="white"
            text="Previous Step"
            customClass="w-40"
            @click="handlePrevious"
          />
        </div>
        <div v-else></div>

        <div v-if="stepTab === 3">
          <UiButton
            :loading="isSubmitting"
            button-type="black"
            :icon="SparklesIcon"
            :icon-position="'left'"
            text="Generate Itinerary"
            customClass="w-52"
            @click="handleSubmit"
          />
        </div>
        <div v-else="">
          <UiButton
            button-type="black"
            :icon="ArrowRight02Icon"
            :icon-position="'right'"
            text="Next Step"
            customClass="w-40"
            @click="handleNext"
          />
        </div>
      </div>
    </div>
  </UiModal>
  <UiModal
    v-if="showConfirmClose"
    v-model="showConfirmClose"
    :is-header="false"
    :is-footer="false"
    :close-on-outside-click="false"
    :width-class="'w-[min(90vw,400px)] rounded-[24px]'"
  >
    <div class="p-6 text-center space-y-4 relative">
      <button
        class="text-[16px] p-2 rounded-full leading-none bg-surface-tint text-on-surface hover:text-primary cursor-pointer absolute right-5 top-5"
        @click="cancelClose"
        aria-label="Close dialog"
      >
        ✕
      </button>
      <div
        class="w-[100px] h-[100px] rounded-full bg-surface-tint mx-auto flex items-center justify-center"
      >
        <img :src="'/icons/warning.svg'" alt="Warning" />
      </div>
      <p class="text-2xl font-semibold mb-3">Are You Sure?</p>
      <p class="text-on-surface-variant text-base">
        If you cancel the itinerary creation process, the data you entered will
        not be saved.
      </p>

      <div class="flex justify-center gap-3 mt-6">
        <UiButton
          button-type="white"
          text="No, thanks"
          customClass="w-1/2 border border-primary text-primary"
          @click="cancelClose"
        />
        <UiButton
          button-type="primary"
          text="Yes"
          customClass="w-1/2"
          @click="confirmClose"
        />
      </div>
    </div>
  </UiModal>
</template>

<script setup>
import { ref, watch } from "vue";
import {
  ArrowRight02Icon,
  SparklesIcon,
  InformationCircleIcon,
  BrushIcon,
  MusicNote03Icon,
  TorriGateIcon,
  Dish02Icon,
  BorobudurIcon,
  Store03Icon,
  BeachIcon,
  NaturalFoodIcon,
  UserLove01Icon,
  MagicWand01Icon,
} from "@hugeicons/core-free-icons";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
import { useToastStore } from "~/stores/toast";
import { computed } from "vue";
import { useRouter } from "vue-router";
import { tripResponse } from "~/datas/tripResponse";
import { debounce } from "~/utils/debounce";

const showConfirmClose = ref(false);
const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(["update:modelValue", "openGenerate", "doneGenerate"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const { generateTrip } = useGenerateItinerary();
const { getStartingPoints } = useGenerateItinerary();
const toastStore = useToastStore();
const router = useRouter();

const tripName = ref("");
const single = ref(null);
const budget = ref("");
const departure = ref("");
const destination = ref("");
const startDate = ref("");
const endDate = ref("");
const isLoadingCities = ref(false);
const isLoadingCitiesDest = ref(false);
const eatInADay = ref("");
const destinationInADay = ref("");
const isSubmitting = ref(false);
const travelerlist = ref([
  { label: "1 traveler", value: "1" },
  { label: "2 travelers", value: "2" },
  { label: "3 travelers", value: "3" },
]);
const destinationDaylist = ref([
  { label: "1 destination", value: "1" },
  { label: "2 destinations", value: "2" },
  { label: "3 destinations", value: "3" },
  { label: "4 destinations", value: "4" },
  { label: "5 destinations", value: "5" },
]);
const eatDaylist = ref([
  { label: "1 time", value: "1" },
  { label: "2 times", value: "2" },
  { label: "3 times", value: "3" },
]);
const cities = ref([]);
const filteredCities = ref([]);
const filteredCitiesDest = ref([]);
const stepTab = ref(2);
const vibeOptions = ref([
  "Artistic inspiration",
  "Cultural exploration",
  "Culinary delights",
  "Historical journey",
  "Local markets",
  "Music & dance",
  "Scenic views",
  "Nature adventure",
  "Spiritual retreat",
  "Traditional crafts",
]);

const selectedVibes = ref([]);

const toggleVibe = (vibe) => {
  const index = selectedVibes.value.indexOf(vibe);
  if (index === -1) {
    selectedVibes.value.push(vibe);
  } else {
    selectedVibes.value.splice(index, 1);
  }
};

const errors = ref({
  tripName: "",
  who: "",
  budget: "",
  departure: "",
  destination: "",
  startDate: "",
  endDate: "",
  startingPoint: "",
});

watch(isOpen, (val) => {
  if (val) {
    tripName.value = "";
    single.value = null;
    budget.value = "";
    departure.value = "";
    destination.value = "";
    startDate.value = "";
    endDate.value = "";
    errors.value = {
      tripName: "",
      who: "",
      budget: "",
      departure: "",
      destination: "",
      startDate: "",
      endDate: "",
    };
  }
});

watch(
  () => props.options,
  (val) => {
    if (val.length > 0 && !open.value) {
      openPanel();
    }
  }
);

const handleCloseAttempt = () => {
  showConfirmClose.value = true;
};

const confirmClose = () => {
  showConfirmClose.value = false;
  isOpen.value = false;
};

const cancelClose = () => {
  showConfirmClose.value = false;
};

const startingPoint = ref("");
const filteredStartingPoints = ref([]);
const isLoadingStartingPoints = ref(false);

const fetchStartingPoints = async (query, targetRef) => {
  if (!query || query.length < 2) {
    return;
  }

  const trimmedQuery = query?.trim();
  if (!trimmedQuery || trimmedQuery.length < 2) {
    targetRef.value = [];
    return;
  }

  isLoadingStartingPoints.value = true;
  try {
    const points = await getStartingPoints(trimmedQuery);
    const data = points?.data ?? points ?? [];

    if (!Array.isArray(data)) {
      targetRef.value = [];
      return;
    }

    targetRef.value = data.map((p) => {
      const [lat, lon] = (p.coordinates || "")
        .split(",")
        .map((x) => parseFloat(x.trim()));

      const addressText = Array.isArray(p.address) ? p.address.join(", ") : "";

      return {
        label: p.name || "Unnamed Place",
        value: p.name || "",
        caption: addressText,
        meta: {
          address: addressText,
          lat: lat || null,
          lon: lon || null,
          link: p.link || "",
          category: p.category || "",
        },
      };
    });
  } catch (err) {
    console.error("Error fetching starting points:", err);
    targetRef.value = [];
  } finally {
    isLoadingStartingPoints.value = false;
  }
};

const filterStartingPoints = debounce(
  (query) => fetchStartingPoints(query, filteredStartingPoints),
  400
);

const validateForm = () => {
  let isValid = true;
  errors.value = {
    tripName: "",
    who: "",
    budget: "",
    departure: "",
    destination: "",
    startDate: "",
    endDate: "",
  };

  if (!tripName.value.trim()) {
    errors.value.tripName = "Trip name is required";
    isValid = false;
  }

  if (!single.value) {
    errors.value.who = "Please select who";
    isValid = false;
  }

  if (!budget.value || Number(budget.value) <= 0) {
    errors.value.budget = "Please enter a valid budget";
    isValid = false;
  }

  if (!departure.value.trim()) {
    errors.value.departure = "Departure location is required";
    isValid = false;
  }

  if (!destination.value.trim()) {
    errors.value.destination = "Destination is required";
    isValid = false;
  }

  if (!startDate.value) {
    errors.value.startDate = "Start date is required";
    isValid = false;
  }

  if (!endDate.value) {
    errors.value.endDate = "End date is required";
    isValid = false;
  }

  if (!startingPoint.value.trim()) {
    errors.value.startingPoint = "Starting point is required";
    isValid = false;
  }

  return isValid;
};

const validateStep = (step) => {
  let isValid = true;

  if (step === 1) {
    errors.value = {
      ...errors.value,
      tripName: "",
      destination: "",
      departure: "",
      startingPoint: "",
    };

    if (!tripName.value.trim()) {
      errors.value.tripName = "Trip name is required";
      isValid = false;
    }

    if (!destination.value.trim()) {
      errors.value.destination = "Destination is required";
      isValid = false;
    }

    if (!departure.value.trim()) {
      errors.value.departure = "Departure location is required";
      isValid = false;
    }

    if (!startingPoint.value.trim()) {
      errors.value.startingPoint = "Starting point is required";
      isValid = false;
    }
  }

  if (step === 2) {
    errors.value.who = "";
    errors.value.destinationInADay = "";
    errors.value.eatInADay = "";
    errors.value.budget = "";
    errors.value.startDate = "";
    errors.value.endDate = "";

    if (!single.value) {
      errors.value.who = "Please select who";
      isValid = false;
    }

    if (!destinationInADay.value) {
      errors.value.destinationInADay = "Please select destinations in one day";
      isValid = false;
    }

    if (!eatInADay.value.trim()) {
      errors.value.eatInADay = "Please select Eat in one day";
      isValid = false;
    }

    if (!startDate.value) {
      errors.value.startDate = "Start date is required";
      isValid = false;
    }

    if (!endDate.value) {
      errors.value.endDate = "End date is required";
      isValid = false;
    }

    if (!budget.value || Number(budget.value) <= 0) {
      errors.value.budget = "Please enter budget";
      isValid = false;
    }
  }

  return isValid;
};

const handleNext = () => {
  if (!validateStep(stepTab.value)) {
    return;
  }

  stepTab.value = stepTab.value + 1;
};

const handlePrevious = () => {
  stepTab.value = stepTab.value - 1;
};

const handleSubmit = async () => {
  if (!validateForm()) {
    toastStore.handleShowToast({
      isShow: true,
      message: "Please fill in all required fields",
      type: "error",
      timer: 3000,
    });
    return;
  }

  isSubmitting.value = true;

  const formatDateOnly = (date) => {
    if (!date) return null;
    const d = new Date(date);
    return d.toISOString().split("T")[0];
  };

  const payload = {
    trip_name: tripName.value,
    who: single.value,
    budget: budget.value,
    departure: departure.value,
    destination: destination.value,
    start_date: formatDateOnly(startDate.value),
    end_date: formatDateOnly(endDate.value),
    starting_point: startingPoint.value || "",
    eat_in_a_day: eatInADay.value || "",
    destination_in_a_day: destinationInADay.value || "",
    travel_vibe: selectedVibes.value.join(", ") || "",
  };

  localStorage.setItem("tripPayload", JSON.stringify(payload));

  isOpen.value = false;
  emit("openGenerate");

  const enrichTripWithPhotos = async (trip) => {
    if (!trip?.days?.length) return trip;

    const newTrip = JSON.parse(JSON.stringify(trip));

    for (const day of newTrip.days) {
      for (const item of day.items) {
        try {
          const res = await $fetch(
            `/api/unsplash?query=${encodeURIComponent(item.name)}`
          );
          item.photo = res?.image ?? null;
        } catch {
          item.photo = null;
        }
      }
    }
    return newTrip;
  };

  const tryGenerate = async (attempt = 1) => {
    try {
      const res = await generateTrip(payload);
      emit("doneGenerate");
      const tripData = res?.data ?? res;
      const enrichedTrip = await enrichTripWithPhotos(tripData);
      localStorage.setItem("tripResponse", JSON.stringify(enrichedTrip));
      router.push("/trip-management/create");
    } catch (error) {
      console.error(`Generate trip failed (attempt ${attempt}):`, error);

      toastStore.handleShowToast({
        isShow: true,
        message: `Failed to generate itinerary (attempt ${attempt})`,
        type: "error",
        timer: 3000,
      });

      emit("doneGenerate");

      if (attempt < 3) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        emit("openGenerate");
        await tryGenerate(attempt + 1);
      } else {
        toastStore.handleShowToast({
          isShow: true,
          message: "All retry attempts failed. Please try again later.",
          type: "error",
          timer: 4000,
        });
      }
    } finally {
      isSubmitting.value = false;
    }
  };

  await tryGenerate(1);
};

const fetchCities = async (query, targetRef, loadingRef) => {
  if (!query || query.length < 2) return;

  loadingRef.value = true;
  try {
    const res = await $fetch(
      `/api/local-cities?search=${encodeURIComponent(query)}`
    );

    const cityList = res?.data ?? [];

    const newList = cityList.map((city) => ({
      label: `${city.name}, ${city.country}`,
      value: city.name,
    }));

    targetRef.value = newList;
  } catch (err) {
    console.error("Failed to fetch cities:", err);
  } finally {
    loadingRef.value = false;
  }
};

const filterCities = debounce(
  (query) => fetchCities(query, filteredCities, isLoadingCities),
  400
);

const filterCitiesDest = debounce(
  (query) => fetchCities(query, filteredCitiesDest, isLoadingCitiesDest),
  400
);
</script>

<style lang="scss" scoped></style>
