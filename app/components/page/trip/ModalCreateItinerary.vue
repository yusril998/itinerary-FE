<template>
  <PageTripModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    title="Create New Trip"
    :close-on-outside-click="false"
    :auto-close="false"
    :width-class="`
      w-[min(100vw-32px,700px)]
      w-full md:w-[720px]
      lg:w-[840px]
      max-h-[100vh] md:max-h-[90vh]
      overflow-y-visible
      h-screen md:h-auto 
      rounded-2xl
    `"
    :isFullMobile="true"
    @closeModal="handleCloseAttempt"
  >
    <PageTripCreateStepProgress :step="stepTab" :total="3" />

    <div class="px-5 md:px-8 pb-6 sm:pb-8">
      <PageTripCreateStepBasicInfo
        v-if="stepTab === 1"
        v-model:tripName="tripName"
        v-model:destination="destination"
        v-model:departure="departure"
        v-model:startingPoint="startingPoint"
        :errors="errors"
        :filteredCities="filteredCities"
        :filteredCitiesDest="filteredCitiesDest"
        :filteredStartingPoints="filteredStartingPoints"
        :isLoadingCities="isLoadingCities"
        :isLoadingCitiesDest="isLoadingCitiesDest"
        :isLoadingStartingPoints="isLoadingStartingPoints"
        @search-destination="filterCitiesDest"
        @search-departure="filterCities"
        @search-starting-point="handleSearchStartingPoints"
      />

      <PageTripCreateStepTripDetails
        v-if="stepTab === 2"
        v-model:single="single"
        v-model:budget="budget"
        v-model:eatInADay="eatInADay"
        v-model:destinationInADay="destinationInADay"
        v-model:startDate="startDate"
        v-model:endDate="endDate"
        :travelerList="travelerList"
        :destinationDayList="destinationDayList"
        :eatDaylist="eatDaylist"
        :errors="errors"
      />

      <PageTripCreateStepTravelVibes
        v-if="stepTab === 3"
        v-model="selectedVibes"
        :vibeOptions="vibeOptions"
      />

      <PageTripCreateStepNavigation
        :step="stepTab"
        :isSubmitting="isSubmitting"
        @next="handleNext"
        @previous="handlePrevious"
        @submit="handleSubmit"
      />
    </div>
  </PageTripModal>
  <PageTripCreateConfirmCloseModal
    v-model="showConfirmClose"
    @confirm-close="confirmClose"
    @cancel-close="cancelClose"
  />

  <PageTripCreateModalDurationWarning
    v-model="showDurationWarning"
    @confirm="handleCloseWarning"
  />
</template>

<script setup>
import { ref, watch } from "vue";
import { useToastStore } from "~/stores/toast";
import { computed } from "vue";
import {
  travelerListData,
  destinationDayListData,
  eatDayListData,
  vibeOptionsData,
} from "~/datas/tripOptions";
import { useTripForm } from "~/composables/useTripForm";

const showConfirmClose = ref(false);
const props = defineProps({
  modelValue: Boolean,
  stepTab: Number,
});
const emit = defineEmits([
  "update:modelValue",
  "openGenerate",
  "doneGenerate",
  "budgetTight",
]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const stepTab = computed({
  get: () => props.stepTab,
  set: (val) => emit("update:stepTab", val),
});

const toastStore = useToastStore();
const startingPoint = ref("");
const tripName = ref("");
const single = ref(null);
const budget = ref("");
const departure = ref("");
const destination = ref({ label: "", value: "", lat: null, lon: null });
const startDate = ref("");
const endDate = ref("");
const eatInADay = ref("");
const destinationInADay = ref("");
const isSubmitting = ref(false);
const travelerList = ref(travelerListData);
const destinationDayList = ref(destinationDayListData);
const eatDaylist = ref(eatDayListData);
const vibeOptions = ref(vibeOptionsData);
const selectedVibes = ref([]);
const firstOpen = ref(true);
const initialBudget = ref("");
const showDurationWarning = ref(false);

const {
  filteredCities,
  filteredCitiesDest,
  filteredStartingPoints,
  isLoadingCities,
  isLoadingCitiesDest,
  isLoadingStartingPoints,
  filterCities,
  filterCitiesDest,
  filterStartingPoints,
  formatDateOnly,
  tryGenerate,
} = useTripForm();

const handleSearchStartingPoints = ({ query, country, lat, lon }) => {
  filterStartingPoints({ query: query || "", country, lat, lon });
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
  if (val && firstOpen.value) {
    firstOpen.value = false;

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

watch(stepTab, (val) => {
  if (val === 2) {
    initialBudget.value = budget.value;
  }
});

const tripDuration = computed(() => {
  if (!startDate.value || !endDate.value) return 0;
  const start = new Date(startDate.value);
  const end = new Date(endDate.value);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
});

watch(tripDuration, (newDuration) => {
  if (newDuration > 7) {
    showDurationWarning.value = true;
  }
});

const handleCloseWarning = () => {
  showDurationWarning.value = false;
};

const handleCloseAttempt = () => {
  showConfirmClose.value = true;
};

const confirmClose = () => {
  showConfirmClose.value = false;
  isOpen.value = false;
  firstOpen.value = true;
};

const cancelClose = () => {
  showConfirmClose.value = false;
};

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

  if (!destination.value?.value?.trim()) {
    errors.value.destination = "Destination is required";
    isValid = false;
  }

  if (!startDate.value) {
    errors.value.startDate = "Start date is required";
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

    if (!destination.value?.value?.trim()) {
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

    if (
      startDate.value &&
      endDate.value &&
      new Date(endDate.value) < new Date(startDate.value)
    ) {
      errors.value.endDate = "End date can't be earlier than start date";
      isValid = false;
    } else if (!endDate.value) {
      errors.value.endDate = "End date can't be earlier than start date";
      isValid = false;
    } else {
      errors.value.endDate = "";
    }

    if (!budget.value || Number(budget.value) <= 0) {
      errors.value.budget = "Please enter budget";
      isValid = false;
    } else if (budget.value === initialBudget.value) {
      errors.value.budget = "You need to increase the budget to proceed";
      isValid = false;
    }
  }

  return isValid;
};

const handleNext = () => {
  if (!validateStep(stepTab.value)) return;

  if (stepTab.value === 2 && tripDuration.value > 7) {
    showDurationWarning.value = true;
    return;
  }

  stepTab.value = stepTab.value + 1;
};

const handlePrevious = () => {
  stepTab.value = stepTab.value - 1;
};

watch(tripName, (v) => {
  if (v?.trim()) errors.value.tripName = "";
});

watch(destination, (v) => {
  if (v?.value?.trim()) errors.value.destination = "";
});

watch(departure, (v) => {
  if (v?.trim()) errors.value.departure = "";
});

watch(startingPoint, (v) => {
  if (v?.trim()) errors.value.startingPoint = "";
});

watch(single, (v) => {
  if (v) errors.value.who = "";
});

watch(destinationInADay, (v) => {
  if (v) errors.value.destinationInADay = "";
});

watch(eatInADay, (v) => {
  if (v) errors.value.eatInADay = "";
});

watch(budget, (v) => {
  if (v && Number(v) > 0) errors.value.budget = "";
});

watch(startDate, (v) => {
  if (v) errors.value.startDate = "";
});

watch(endDate, (v) => {
  if (!v) return;

  if (new Date(v) < new Date(startDate.value)) {
    errors.value.endDate = "End date can't be earlier than start date";
  } else {
    errors.value.endDate = "";
  }
});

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

  const payload = {
    trip_name: tripName.value,
    who: single.value,
    budget: budget.value,
    departure: departure.value,
    destination: destination.value.value,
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

  await tryGenerate(payload, isSubmitting, emit);
};
</script>

<style lang="scss" scoped></style>
