<template>
  <div class="space-y-3">
    <UiInput
      v-model="localTripName"
      label="Trip name"
      placeholder="Give your trip a name..."
      :error="errors.tripName"
    />

    <PageTripDropdownCity
      v-model="localDestination"
      :options="filteredCitiesDest"
      label="Destination"
      placeholder="Search city..."
      :searchable="true"
      :error="errors.destination"
      :loading="isLoadingCitiesDest"
      @search="(q) => emit('search-destination', q)"
    />

    <UiDropdown
      v-model="localDeparture"
      :options="filteredCities"
      label="From"
      placeholder="You depart from?"
      :searchable="true"
      :error="errors.departure"
      @search="(q) => emit('search-departure', q)"
      :loading="isLoadingCities"
    />

    <PageTripStartingPointDropdown
      v-model="localStartingPoint"
      :options="filteredStartingPoints"
      label="Starting Point"
      placeholder="Where do you want to start your trip?"
      :searchable="true"
      :loading="isLoadingStartingPoints"
      :error="errors.startingPoint"
      @search="handleSearchStartingPoint"
    />

    <div class="text-xxs md:text-xs text-on-surface-variant mt-1 flex gap-1">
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
import { computed } from "vue";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  tripName: String,
  destination: {
    type: Object,
    default: () => ({ label: "", value: "", lat: null, lon: null }),
  },
  departure: String,
  startingPoint: String,
  errors: Object,
  filteredCities: Array,
  filteredCitiesDest: Array,
  filteredStartingPoints: Array,
  isLoadingCities: Boolean,
  isLoadingCitiesDest: Boolean,
  isLoadingStartingPoints: Boolean,
});

const emit = defineEmits([
  "update:tripName",
  "update:destination",
  "update:departure",
  "update:startingPoint",
  "search-destination",
  "search-departure",
  "search-starting-point",
]);

const handleSearchStartingPoint = (query) => {
  const dest = localDestination.value || { value: "", lat: null, lon: null };

  emit("search-starting-point", {
    query,
    country: dest.value,
    lat: dest.lat,
    lon: dest.lon,
  });
};

const localTripName = computed({
  get: () => props.tripName,
  set: (v) => emit("update:tripName", v),
});

const localDestination = computed({
  get: () => props.destination,
  set: (v) => emit("update:destination", v),
});

const localDeparture = computed({
  get: () => props.departure,
  set: (v) => emit("update:departure", v),
});

const localStartingPoint = computed({
  get: () => props.startingPoint,
  set: (v) => emit("update:startingPoint", v),
});
</script>
