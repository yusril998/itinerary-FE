<template>
  <div ref="mapRef" class="w-full h-64 rounded-lg mt-4 shadow"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import "leaflet/dist/leaflet.css";

const props = defineProps({
  lat: Number,
  lon: Number,
  title: String,
  address: String,
});

const mapRef = ref(null);
let map = null;
let marker = null;
let L;

const initMap = async () => {
  if (!process.client || !props.lat || !props.lon) return;

  const leaflet = await import("leaflet");
  L = leaflet.default;

  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: new URL(
      "leaflet/dist/images/marker-icon-2x.png",
      import.meta.url
    ).href,
    iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url)
      .href,
    shadowUrl: new URL("leaflet/dist/images/marker-shadow.png", import.meta.url)
      .href,
  });

  map = L.map(mapRef.value).setView([props.lat, props.lon], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
  }).addTo(map);

  marker = L.marker([props.lat, props.lon])
    .addTo(map)
    .bindPopup(`<strong>${props.title}</strong><br>${props.address || ""}`);
};

onMounted(() => {
  initMap();
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }
});

watch(
  () => [props.lat, props.lon],
  async ([lat, lon]) => {
    if (map && lat && lon) {
      map.setView([lat, lon], 13);
      if (marker) marker.remove();

      marker = L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`<strong>${props.title}</strong><br>${props.address || ""}`);
    } else {
      await initMap();
    }
  }
);
</script>

<style scoped>
.leaflet-container {
  z-index: 0;
}
</style>
