<template>
  <div ref="mapRef" class="w-[42vw] h-[90vh] rounded-xl shadow"></div>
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

const renderMarkers = () => {
  if (!map || !props.locations.length) return;

  markers.forEach((m) => map.removeLayer(m));
  markers = [];

  const bounds = [];

  props.locations.forEach((loc) => {
    const marker = L.marker([loc.lat, loc.lon])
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
      iconRetinaUrl: new URL(
        "leaflet/dist/images/marker-icon-2x.png",
        import.meta.url
      ).href,
      iconUrl: new URL("leaflet/dist/images/marker-icon.png", import.meta.url)
        .href,
      shadowUrl: new URL(
        "leaflet/dist/images/marker-shadow.png",
        import.meta.url
      ).href,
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
