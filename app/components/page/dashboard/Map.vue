<template>
  <div class="flex-1">
    <div class="text-base md:text-xl font-semibold w-full mb-3 md:mb-5">
      <span>Trip Location</span>
    </div>

    <div class="rounded-xl md:rounded-[24px] overflow-hidden">
      <div ref="mapRef" class="w-full shadow md:h-[450px] aspect-3/2"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import "leaflet/dist/leaflet.css";

const props = defineProps({
  markers: {
    type: Array,
    default: () => [],
  },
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

const renderMarkers = () => {
  if (!map || !props.markers) return;

  if (marker) {
    marker.remove();
    marker = null;
  }

  if (props.markers.length === 0) {
    map.setView([-2.5489, 118.0149], 5);
    return;
  }

  props.markers.forEach((m) => {
    if (!m.lat || !m.lon) return;

    L.marker([m.lat, m.lon], {
      icon: getCategoryIcon(m.category),
    })
      .addTo(map)
      .bindPopup(`<strong>${m.title}</strong><br>${m.address || ""}`);
  });

  const validMarkers = props.markers.filter((m) => m.lat && m.lon);

  if (validMarkers.length > 0) {
    const group = L.featureGroup(
      validMarkers.map((m) => L.marker([m.lat, m.lon]))
    );
    map.fitBounds(group.getBounds(), { padding: [40, 40] });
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

watch(
  () => props.markers,
  () => {
    if (map) {
      renderMarkers();
    }
  },
  { deep: true }
);
</script>

<style scoped>
.leaflet-container {
  z-index: 0;
}
</style>
