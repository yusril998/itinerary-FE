<template>
  <div class="space-y-3">
    <UiInput
      v-model="localTripName"
      label="Trip name"
      placeholder="Give your trip a name..."
      :error="errors.tripName"
    />

    <UiDropdown
      v-model="localDeparture"
      :options="filteredCities"
      label="From"
      placeholder="Your depart from?"
      :searchable="true"
      :error="errors.departure"
      @search="(q) => emit('search-departure', q)"
      :loading="isLoadingCities"
    />

    <PageTripDropdownCity
      v-model="localDestination"
      :options="filteredCitiesDest"
      label="Destination"
      placeholder="Where do you want to go?"
      :searchable="true"
      :error="errors.destination"
      :loading="isLoadingCitiesDest"
      @search="(q) => emit('search-destination', q)"
    />

    <PageTripStartingPointDropdown
      v-model="localStartingPoint"
      :options="filteredStartingPoints"
      label="Starting Point"
      placeholder="Where do you want to start your trip?"
      :searchable="true"
      :loading="isLoadingStartingPoints"
      :error="errors.startingPoint"
      :disabled="isStartingPointDisabled"
      @search="handleSearchStartingPoint"
      @open="() => handleSearchStartingPoint('')"
    />

    <div class="text-xxs md:text-xs text-on-surface-variant mt-1 flex gap-1">
      <UiIcon
        :icon="InformationCircleIcon"
        size="16"
        class="text-on-surface-variant"
      />
      Start from a place in your destination — your hotel, a station, the
      airport, etc.
    </div>
  </div>
</template>

<script setup>
import { computed, watch } from "vue";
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
  const dest = localDestination.value;
  let destName = "";
  let lat = null;
  let lon = null;

  if (dest) {
    if (typeof dest === "string") {
      destName = dest;
    } else {
      destName = dest.value || dest.label || "";
      lat = dest.lat;
      lon = dest.lon;
    }
  }

  emit("search-starting-point", {
    query: query || "",
    country: destName,
    lat: lat,
    lon: lon,
  });
};

const isStartingPointDisabled = computed(() => {
  const dep = localDeparture.value;
  const dest = localDestination.value;
  const hasDeparture = dep && dep !== "";
  const hasDestination = dest && dest.value;

  return !(hasDeparture && hasDestination);
});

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

watch(isStartingPointDisabled, (disabled) => {
  if (disabled) {
    emit("update:startingPoint", null);
  }
});
</script>
