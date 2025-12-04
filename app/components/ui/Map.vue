<template>
  <div ref="mapRef" class="w-full rounded-[24px] shadow h-[450px]"></div>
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
  Hotel: "/markers/accommodation-marker.png",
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
  if (!process.client) return;

  const leaflet = await import("leaflet");
  L = leaflet.default;

  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "",
    iconUrl: "",
    shadowUrl: "",
  });

  const defaultLat = -2.5489;
  const defaultLon = 118.0149;

  const lat = props.lat ?? defaultLat;
  const lon = props.lon ?? defaultLon;
  const zoom = props.lat && props.lon ? 13 : 5;

  map = L.map(mapRef.value).setView([lat, lon], zoom);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
  }).addTo(map);

  if (props.lat && props.lon) {
    marker = L.marker([props.lat, props.lon], {
      icon: getCategoryIcon(props.category),
    })
      .addTo(map)
      .bindPopup(`<strong>${props.title}</strong><br>${props.address || ""}`);
  }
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
    const defaultLat = -2.5489;
    const defaultLon = 118.0149;

    if (map) {
      if (lat && lon) {
        map.setView([lat, lon], 13);

        if (marker) marker.remove();

        marker = L.marker([lat, lon], {
          icon: getCategoryIcon(props.category),
        })
          .addTo(map)
          .bindPopup(
            `<strong>${props.title}</strong><br>${props.address || ""}`
          );
      } else {
        if (marker) marker.remove();
        marker = null;

        map.setView([defaultLat, defaultLon], 5);
      }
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
