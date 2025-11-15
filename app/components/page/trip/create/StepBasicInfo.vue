<template>
  <div class="space-y-3">
    <UiInput
      v-model="local.tripName"
      label="Trip name"
      placeholder="Give your trip a name..."
      :error="errors.tripName"
    />

    <UiDropdown
      v-model="local.destination"
      :options="filteredCitiesDest"
      label="Destination"
      placeholder="Search city..."
      :searchable="true"
      :error="errors.destination"
      :loading="isLoadingCitiesDest"
      @search="$emit('searchDestination', $event)"
    />

    <UiDropdown
      v-model="local.departure"
      :options="filteredCities"
      label="From"
      placeholder="You depart from?"
      :searchable="true"
      :error="errors.departure"
      @search="$emit('searchDeparture', $event)"
      class="mb-5"
      :loading="isLoadingCities"
    />

    <PageTripStartingPointDropdown
      v-model="local.startingPoint"
      :options="filteredStartingPoints"
      label="Starting Point"
      placeholder="Select a starting point..."
      :searchable="true"
      :loading="isLoadingStartingPoints"
      :error="errors.startingPoint"
      @search="$emit('searchStartingPoint', $event)"
    />

    <div class="text-xs text-on-surface-variant mt-1 flex gap-1">
      <UiIcon
        :icon="InformationCircleIcon"
        size="16"
        class="text-on-surface-variant"
      />
      Your house, the hotel where you’re staying, the station, the airport, etc.
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from "vue";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
  },
  errors: {
    type: Object,
    default: () => ({}),
  },
  filteredCities: Array,
  filteredCitiesDest: Array,
  filteredStartingPoints: Array,
  isLoadingCities: Boolean,
  isLoadingCitiesDest: Boolean,
  isLoadingStartingPoints: Boolean,
});

const emit = defineEmits([
  "update:modelValue",
  "searchDestination",
  "searchDeparture",
  "searchStartingPoint",
]);

const local = reactive({
  tripName: props.modelValue.tripName || "",
  destination: props.modelValue.destination || "",
  departure: props.modelValue.departure || "",
  startingPoint: props.modelValue.startingPoint || "",
});

watch(
  () => props.modelValue,
  (v) => {
    Object.assign(local, v);
  }
);

watch(
  local,
  (v) => {
    emit("update:modelValue", v);
  },
  { deep: true }
);
</script>
