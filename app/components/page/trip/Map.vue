<template>
  <div
    ref="mapRef"
    class="w-full md:w-[42vw] h-40 md:h-[90vh] rounded-xl mb-5 md:mb-0"
  ></div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import "leaflet/dist/leaflet.css";

const props = defineProps({
  locations: {
    type: Array,
    default: () => [],
  },
});

const mapRef = ref(null);
let map = null;
let markers = [];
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
    iconSize: [42, 42],
    iconAnchor: [18, 36],
    popupAnchor: [0, -30],
  });
};

const renderMarkers = () => {
  if (!map || !props.locations.length) return;

  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  const bounds = [];

  props.locations.forEach((loc) => {
    const marker = L.marker([loc.lat, loc.lon], {
      icon: getCategoryIcon(loc.category),
    })
      .addTo(map)
      .bindPopup(`<strong>${loc.title}</strong><br>${loc.address || ""}`);

    markers.push(marker);
    bounds.push([loc.lat, loc.lon]);
  });

  if (bounds.length > 1) {
    map.fitBounds(bounds, { padding: [50, 50] });
  } else if (bounds.length === 1) {
    map.setView(bounds[0], 13);
  }
};

onMounted(async () => {
  if (process.client) {
    const leaflet = await import("leaflet");
    L = leaflet.default;

    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "",
      iconUrl: "",
      shadowUrl: "",
    });
  }

  if (!map && mapRef.value && props.locations.length) {
    map = L.map(mapRef.value).setView(
      [props.locations[0].lat, props.locations[0].lon],
      12
    );

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
    }).addTo(map);
  }

  renderMarkers();
});

onBeforeUnmount(() => {
  if (map) {
    map.remove();
    map = null;
  }
});

watch(
  () => props.locations,
  () => {
    renderMarkers();
  },
  { deep: true }
);
</script>

<style scoped>
.leaflet-container {
  z-index: 0;
}
</style>
