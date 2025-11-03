<template>
  <UiModal
    v-model="isOpen"
    :is-header="true"
    :is-footer="false"
    title="Create New Trip"
    :close-on-outside-click="true"
    :width-class="`
      w-[min(100vw-32px,700px)]
      md:w-[720px]
      lg:w-[840px]
      max-h-[90vh]
      overflow-y-visible
      rounded-2xl
    `"
  >
    <div class="px-5 md:px-8 pb-6 sm:pb-8 h-1 w-full flex gap-1">
      <div
        class="h-1 w-1/3 rounded-full"
        :class="stepTab >= 1 ? 'bg-on-surface' : ''"
      ></div>
      <div
        class="h-1 w-1/3 rounded-full"
        :class="stepTab >= 2 ? 'bg-on-surface' : 'bg-outline'"
      ></div>
      <div
        class="h-1 w-1/3 rounded-full"
        :class="stepTab >= 3 ? 'bg-on-surface' : 'bg-outline'"
      ></div>
    </div>
    <div class="px-5 md:px-8 pb-6 sm:pb-8">
      <UiInput
        v-model="tripName"
        label="Trip name"
        placeholder="Give your trip a name..."
        :error="errors.tripName"
      />

      <div
        class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 my-5 sm:my-[25px]"
      >
        <UiDropdown
          v-model="single"
          :options="list"
          :searchable="false"
          label="Who"
          placeholder="Pilih"
          :error="errors.who"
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

      <div class="grid grid-cols-1 gap-4 sm:gap-[25px] mb-5 sm:mb-[25px]">
        <UiDropdown
          v-model="departure"
          :options="filteredCities"
          label="Departure"
          placeholder="Search city..."
          :searchable="true"
          :error="errors.departure"
          @search="filterCities"
        />
        <UiDropdown
          v-model="destination"
          :options="filteredCitiesDest"
          label="Destination"
          placeholder="Search city..."
          :searchable="true"
          :error="errors.destination"
          @search="filterCitiesDest"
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
          class="hidden md:flex items-center justify-center self-center mt-4"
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

      <div class="mt-2 flex md:hidden items-center justify-center">
        <UiIcon
          :icon="ArrowRight02Icon"
          size="20"
          class="text-on-surface-variant"
        />
      </div>

      <div class="flex justify-end mt-8">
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
    </div>
  </UiModal>
</template>

<script setup>
import { ref, watch } from "vue";
import { ArrowRight02Icon, SparklesIcon } from "@hugeicons/core-free-icons";
import { useGenerateItinerary } from "~/composables/useGenerateItinerary";
import { useToastStore } from "~/stores/toast";
import { computed } from "vue";
import { useRouter } from "vue-router";
import { tripResponse } from "~/datas/tripResponse";
import { debounce } from "~/utils/debounce";

const props = defineProps({ modelValue: Boolean });
const emit = defineEmits(["update:modelValue", "openGenerate", "doneGenerate"]);

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const { generateTrip } = useGenerateItinerary();
const toastStore = useToastStore();
const router = useRouter();

const tripName = ref("");
const single = ref(null);
const budget = ref("");
const departure = ref("");
const destination = ref("");
const startDate = ref("");
const endDate = ref("");
const isSubmitting = ref(false);
const list = ref([
  { label: "1 Traveler", value: "1" },
  { label: "2 Traveler", value: "2" },
  { label: "3 Traveler", value: "3" },
]);
const cities = ref([]);
const filteredCities = ref([]);
const filteredCitiesDest = ref([]);
const stepTab = ref(1);

const errors = ref({
  tripName: "",
  who: "",
  budget: "",
  departure: "",
  destination: "",
  startDate: "",
  endDate: "",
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

  return isValid;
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
    who: Number(single.value),
    budget: budget.value,
    departure: departure.value,
    destination: destination.value,
    start_date: formatDateOnly(startDate.value),
    end_date: formatDateOnly(endDate.value),
  };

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
          if (res?.image) {
            item.photo = res.image;
          } else {
            item.photo = null;
          }
        } catch (e) {
          console.error(`Gagal memuat gambar untuk ${item.name}:`, e);
          item.photo = null;
        }
      }
    }

    return newTrip;
  };

  try {
    const res = await generateTrip(payload);
    emit("doneGenerate");
    const tripData = res?.data ?? res;
    const enrichedTrip = await enrichTripWithPhotos(tripData);
    localStorage.setItem("tripResponse", JSON.stringify(enrichedTrip));
    router.push("/trip-management/create");
  } catch (error) {
    console.error(error);
    toastStore.handleShowToast({
      isShow: true,
      message: "Failed to generate itinerary",
      type: "error",
      timer: 3000,
    });
  } finally {
    isSubmitting.value = false;
  }
};

const fetchCities = async (query, targetRef) => {
  console.log("oke");
  if (!query || query.length < 2) {
    return;
  }

  try {
    const res = await $fetch(`/api/cities?search=${encodeURIComponent(query)}`);
    const cityList = res?.data ?? [];
    const currentValue =
      targetRef === filteredCities ? departure.value : destination.value;
    const currentLabel = targetRef.value.find((c) => c.value === currentValue);

    const newList = cityList.map((city) => ({
      label: `${city.name}, ${city.country}`,
      value: city.name,
    }));

    if (
      currentValue &&
      !newList.some((c) => c.value === currentValue) &&
      currentLabel
    ) {
      newList.unshift(currentLabel);
    }

    targetRef.value = newList;
  } catch (err) {
    console.error("Failed to fetch cities:", err);
  }
};

const filterCities = debounce(
  (query) => fetchCities(query, filteredCities),
  400
);
const filterCitiesDest = debounce(
  (query) => fetchCities(query, filteredCitiesDest),
  400
);
</script>

<style lang="scss" scoped></style>
