<template>
  <div ref="mapRef" class="w-full h-[80vh] rounded-xl shadow"></div>
</template>

<script setup>
import { onMounted, ref } from "vue";

const GOOGLE_MAPS_API_KEY = useRuntimeConfig().public.GOOGLE_MAPS_API_KEY;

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

onMounted(async () => {
  const storedTrip = localStorage.getItem("tripResponse");
  if (!storedTrip) {
    console.warn("Tidak ada tripResponse di localStorage");
    return;
  }

  const trip = JSON.parse(storedTrip);
  if (!trip?.days?.length) {
    console.warn("Data trip kosong");
    return;
  }

  const allLocations = trip.days.flatMap((day) =>
    day.items.map((item) => ({
      title: item.title,
      lat: item.lat,
      lon: item.lon,
      address: item.address,
    }))
  );

  const googleMaps = await loadGoogleMaps();

  const center = {
    lat: allLocations[0].lat,
    lng: allLocations[0].lon,
  };

  map = new googleMaps.Map(mapRef.value, {
    center,
    zoom: 12,
  });

  const bounds = new googleMaps.LatLngBounds();

  allLocations.forEach((loc) => {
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
});
</script>
