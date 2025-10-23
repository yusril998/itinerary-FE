<template>
  <section class="grid grid-cols-1">
    <div
      class="bg-black opacity-30 inset-0 left-[240px] absolute pointer-events-none"
      v-if="selectedPlace"
    ></div>
    <CardTimelineDestination
      v-for="(item, index) in items"
      :key="index"
      :title="item.title"
      :name="item.name"
      :type="item.category"
      :thumbnail="item.photo"
      :description="item.description"
      :time-text="item.time"
      :price-text="item.cost_estimate"
      :order="index"
      :distance-km="item.distance_km"
      :google-maps-url="item.google_maps_url"
      @click="openDetail(item.name, item.description, item.lon, item.lat)"
      class="cursor-pointer"
    />

    <ModalDetail
      :show="Boolean(selectedPlace)"
      :name="selectedPlace"
      :description="selectedDescription"
      :lon="selectedLon"
      :lat="selectedLat"
      @close="selectedPlace = null"
    />
  </section>
</template>

<script setup>
import { ref } from "vue";
import CardTimelineDestination from "./CardTimelineDestination.vue";
import ModalDetail from "@/components/page/trip/ModalDetail.vue";

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
});

const selectedPlace = ref(null);
const selectedDescription = ref(null);
const selectedLon = ref(null);
const selectedLat = ref(null);

const openDetail = (name, description, lon, lat) => {
  selectedPlace.value = name;
  selectedDescription.value = description;
  selectedLon.value = lon;
  selectedLat.value = lat;
};
</script>

<style scoped></style>
