<template>
  <div ref="mapRef" class="w-full h-full"></div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

const props = defineProps({
  from: { type: Object, required: true },
  to: { type: Object, required: true },
  baseCost: { type: Number, required: true },
});

const emit = defineEmits(["route-data"]);

const mapRef = ref(null);

let map = null;
let L = null;
let routingControl = null;
let markers = [];
let destroyed = false;

const categoryIcons = {
  Hotel: "/markers/accommodation-marker.png",
  "Food & Drink": "/markers/food-marker.png",
  Transport: "/markers/transport-marker.png",
  Attraction: "/markers/attraction-marker.png",
};

const getCategoryIcon = (category) =>
  L.icon({
    iconUrl: categoryIcons[category] || "/markers/default.png",
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -36],
  });

const getVehicleFromStorage = () => {
  try {
    const raw = localStorage.getItem("trip-locations");
    if (!raw) return "car";

    const locations = JSON.parse(raw);
    if (!Array.isArray(locations)) return "car";

    const match = locations.find(
      (l) => l.lat == props.from.lat && l.lon == props.from.lon
    );

    if (!match || !match.vehicle || match.vehicle === "-") return "car";

    if (match.vehicle === "motor") return "motor";
    return "car";
  } catch {
    return "car";
  }
};

const getOsrmProfile = (mode) => {
  if (mode === "walk") return "foot";
  return "driving";
};

const getRouteColor = (mode) => {
  if (mode === "walk") return "#22c55e";
  if (mode === "motor") return "#f59e0b";
  return "#440dfa";
};

const buildRoute = async (mode) => {
  if (!map || !L || destroyed) return;

  if (routingControl) {
    map.removeControl(routingControl);
    routingControl = null;
    await nextTick();
  }

  const router = L.Routing.osrmv1({
    serviceUrl: "https://router.project-osrm.org/route/v1",
    profile: getOsrmProfile(mode),
    timeout: 30 * 1000,
  });

  routingControl = L.Routing.control({
    waypoints: [
      L.latLng(props.from.lat, props.from.lon),
      L.latLng(props.to.lat, props.to.lon),
    ],
    router,
    routeWhileDragging: false,
    addWaypoints: false,
    draggableWaypoints: false,
    fitSelectedRoutes: false,
    show: false,
    createMarker: () => null,
    lineOptions: {
      styles: [
        {
          color: getRouteColor(mode),
          weight: 8,
          opacity: 1,
        },
      ],
    },
  }).addTo(map);

  routingControl.once("routesfound", (e) => {
    const route = e.routes?.[0];
    if (!route) return;

    // const steps = route.instructions.map((i) => i.text);
    const steps = route.instructions.map((step) => ({
      instruction: step.text,
      distance: step.distance,
    }));
    console.log(steps);
    const distance = route.summary.totalDistance;
    const totalTime = route.summary.totalTime;
    const modes = ["car", "motor", "walk"];
    const dataByMode = {};

    modes.forEach((m) => {
      let price = 0;

      if (m === "walk") price = 0;
      else if (mode === "car") {
        if (m === "car") price = props.baseCost;
        if (m === "motor") price = Math.round(props.baseCost * 0.6);
      } else {
        if (m === "motor") price = props.baseCost;
        if (m === "car") price = Math.round(props.baseCost * 1.6);
      }

      dataByMode[m] = {
        totalDistance: distance,
        totalTime,
        steps,
        price,
      };
    });

    emit("route-data", {
      from: props.from,
      to: props.to,
      activeMode: mode,
      modes,
      dataByMode,
    });

    map.fitBounds(
      [
        [props.from.lat, props.from.lon],
        [props.to.lat, props.to.lon],
      ],
      { padding: [80, 80] }
    );
  });
};

onMounted(async () => {
  if (!process.client) return;

  const leaflet = await import("leaflet");
  await import("leaflet-routing-machine");
  L = leaflet.default;

  await nextTick();

  const selectedMode = getVehicleFromStorage();

  map = L.map(mapRef.value).setView([props.from.lat, props.from.lon], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  markers.push(
    L.marker([props.from.lat, props.from.lon], {
      icon: getCategoryIcon(props.from.category),
    }).addTo(map),

    L.marker([props.to.lat, props.to.lon], {
      icon: getCategoryIcon(props.to.category),
    }).addTo(map)
  );

  buildRoute(selectedMode);
});

onBeforeUnmount(() => {
  destroyed = true;
  routingControl && map?.removeControl(routingControl);
  markers.forEach((m) => map?.removeLayer(m));
  map?.remove();
});
</script>

<style scoped>
.leaflet-container {
  z-index: 0;
}
</style>
