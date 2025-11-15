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
  category: String,
});

const mapRef = ref(null);
let map = null;
let marker = null;
let L;

const categoryIcons = {
  Accommodation: "/markers/accommodation-marker.png",
  "Food & Drink": "/markers/food-marker.png",
  Transport: "/markers/transport-marker.png",
  Attraction: "/markers/attraction-marker.png",
};

const getCategoryIcon = (category) => {
  const iconUrl = categoryIcons[category] || "/markers/default.png";

  return L.icon({
    iconUrl,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -30],
  });
};

const initMap = async () => {
  if (!process.client || !props.lat || !props.lon) return;

  const leaflet = await import("leaflet");
  L = leaflet.default;

  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "",
    iconUrl: "",
    shadowUrl: "",
  });

  map = L.map(mapRef.value).setView([props.lat, props.lon], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
  }).addTo(map);

  marker = L.marker([props.lat, props.lon], {
    icon: getCategoryIcon(props.category),
  })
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
  () => [props.lat, props.lon, props.category],
  async ([lat, lon]) => {
    if (!lat || !lon) return;

    if (map) {
      map.setView([lat, lon], 13);

      if (marker) marker.remove();

      marker = L.marker([lat, lon], { icon: getCategoryIcon(props.category) })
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
