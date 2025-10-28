<template>
  <div ref="mapRef" class="w-full h-[80vh] rounded-xl shadow"></div>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";

const GOOGLE_MAPS_API_KEY = useRuntimeConfig().public.GOOGLE_MAPS_API_KEY;

const props = defineProps({
  locations: {
    type: Array,
    default: () => [],
  },
});

const mapRef = ref(null);
let map;

const loadGoogleMaps = () => {
  return new Promise((resolve) => {
    if (window.google && window.google.maps) {
      resolve(window.google.maps);
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}`;
    script.async = true;
    document.head.appendChild(script);

    script.onload = () => {
      resolve(window.google.maps);
    };
  });
};

const renderMap = async () => {
  if (!props.locations.length) {
    console.warn("No locations provided to Map.vue");
    return;
  }

  const googleMaps = await loadGoogleMaps();

  const center = {
    lat: props.locations[0].lat,
    lng: props.locations[0].lon,
  };

  map = new googleMaps.Map(mapRef.value, {
    center,
    zoom: 12,
  });

  const bounds = new googleMaps.LatLngBounds();

  props.locations.forEach((loc) => {
    const marker = new googleMaps.Marker({
      position: { lat: loc.lat, lng: loc.lon },
      map,
      title: loc.title,
    });

    const infoWindow = new googleMaps.InfoWindow({
      content: `
        <div style="font-size:14px;">
          <strong>${loc.title}</strong><br/>
          <span>${loc.address}</span>
        </div>
      `,
    });

    marker.addListener("click", () => {
      infoWindow.open(map, marker);
    });

    bounds.extend(marker.getPosition());
  });

  map.fitBounds(bounds);
};

watch(
  () => props.locations,
  (val) => {
    if (val.length) renderMap();
  },
  { immediate: true, deep: true }
);
</script>
