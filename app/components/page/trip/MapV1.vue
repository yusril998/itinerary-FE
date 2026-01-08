<template>
  <div
    ref="mapRef"
    class="w-full md:w-full h-40 md:h-[90vh] mb-5 md:mb-0"
  ></div>

  <ModalMapDestination
    :visible="showModal"
    :data="selectedRouteData"
    @close="handleCloseModal"
  />
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import ModalMapDestination from "~/components/page/trip/ModalMapDestination.vue";

const props = defineProps({
  locations: { type: Array, default: () => [] },
  expanded: { type: Boolean, default: false },
});

const emit = defineEmits(["expand", "collapse"]);

const mapRef = ref(null);
let L = null;
let map = null;
let markers = [];
let routingControl = null;

const showModal = ref(false);
const selectedRouteData = ref({});

const categoryIcons = {
  Hotel: "/markers/accommodation-marker.png",
  "Food & Drink": "/markers/food-marker.png",
  Transport: "/markers/transport-marker.png",
  Attraction: "/markers/attraction-marker.png",
};

const openRouteByIndex = (index) => {
  if (!props.locations.length) return;

  let from, to;
  if (index === props.locations.length - 1) {
    from = props.locations[index - 1];
    to = props.locations[index];
  } else {
    from = props.locations[index];
    to = props.locations[index + 1];
  }

  emit("expand");
  drawSingleRoute(from, to);
};

defineExpose({
  openRouteByIndex,
});

const getCategoryIcon = (category) => {
  const iconUrl = categoryIcons[category] || "/markers/default.png";
  return L.icon({
    iconUrl,
    iconSize: [42, 42],
    iconAnchor: [21, 42],
    popupAnchor: [0, -36],
  });
};

const drawSingleRoute = async (from, to) => {
  if (!map || !L) return;

  if (routingControl) {
    try {
      map.removeControl(routingControl);
    } catch {}
    routingControl = null;
  }

  showModal.value = true;
  selectedRouteData.value = { from, to, modes: [], dataByMode: {} };

  try {
    const router = L.Routing.osrmv1({
      serviceUrl: "https://router.project-osrm.org/route/v1",
      profile: "car",
    });

    const control = L.Routing.control({
      waypoints: [L.latLng(from.lat, from.lon), L.latLng(to.lat, to.lon)],
      router,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: false,
      show: false,
      createMarker: () => null,
    }).addTo(map);

    control.on("routesfound", (e) => {
      const route = e.routes[0];
      if (!route) return;

      const steps = route.instructions.map((ins) => ins.text);
      const distance = route.summary.totalDistance;
      const distanceKm = distance / 1000;

      const modes = ["car", "motor", "walk"];
      const dataByMode = {};
      modes.forEach((mode) => {
        const speed = mode === "car" ? 50 : mode === "motor" ? 40 : 5;
        const timeInSeconds = (distanceKm / speed) * 3600;
        const price =
          mode === "car"
            ? Math.round(distanceKm * 5000)
            : mode === "motor"
            ? Math.round(distanceKm * 3000)
            : 0;

        dataByMode[mode] = {
          totalDistance: distance,
          totalTime: timeInSeconds,
          steps,
          price,
        };
      });

      selectedRouteData.value = { from, to, modes, dataByMode };

      routingControl = L.Routing.control({
        waypoints: [L.latLng(from.lat, from.lon), L.latLng(to.lat, to.lon)],
        router,
        addWaypoints: false,
        draggableWaypoints: false,
        fitSelectedRoutes: false,
        show: false,
        createMarker: () => null,
        routeLine: (route) => {
          return L.Routing.line(route, {
            styles: [{ color: "#36aef7", weight: 7, opacity: 0.9 }],
          });
        },
      }).addTo(map);

      const bounds = L.latLngBounds([
        [from.lat, from.lon],
        [to.lat, to.lon],
      ]);

      map.fitBounds(bounds, {
        paddingTopLeft: [300, 50],
        paddingBottomRight: [100, 50],
        animate: true,
      });

      try {
        map.removeControl(control);
      } catch {}
    });

    control.on("routingerror", () => {
      try {
        map.removeControl(control);
      } catch {}
    });
  } catch (err) {
    console.error("Error mengambil rute OSRM:", err);
  }
};

const drawFullRoute = () => {
  if (!map || !L || props.locations.length < 2) return;
  if (routingControl) {
    try {
      map.removeControl(routingControl);
    } catch {}
    routingControl = null;
  }

  const waypoints = props.locations.map((loc) => L.latLng(loc.lat, loc.lon));

  routingControl = L.Routing.control({
    waypoints,
    router: L.Routing.osrmv1({
      serviceUrl: "https://router.project-osrm.org/route/v1",
    }),
    addWaypoints: false,
    draggableWaypoints: false,
    fitSelectedRoutes: true,
    show: false,
    createMarker: () => null,
    routeLine: (route) => {
      const line = L.Routing.line(route, {
        styles: [{ color: "#36aef7", weight: 7, opacity: 0.9 }],
      });
      line.on("click", () => console.log("Route clicked:", route.summary));
      return line;
    },
  }).addTo(map);
};

const panMapLeft = (offset = 200) => {
  if (!map) return;
  map.panBy([-offset, 0], { animate: true });
};

const handleDestinationClick = (index) => {
  if (!props.locations || props.locations.length < 2) return;

  emit("expand");

  let from, to;
  if (index === props.locations.length - 1) {
    from = props.locations[index - 1];
    to = props.locations[index];
  } else {
    from = props.locations[index];
    to = props.locations[index + 1];
  }

  drawSingleRoute(from, to);
};

const renderMarkers = () => {
  if (!map || !L || !props.locations.length) return;

  markers.forEach((m) => {
    try {
      map.removeLayer(m);
    } catch {}
  });
  markers = [];

  const bounds = [];
  props.locations.forEach((loc, index) => {
    const marker = L.marker([loc.lat, loc.lon], {
      icon: getCategoryIcon(loc.category),
    })
      .addTo(map)
      .bindPopup(`<strong>${loc.title}</strong>`);

    marker.on("click", () => handleDestinationClick(index));
    markers.push(marker);
    bounds.push([loc.lat, loc.lon]);
  });

  bounds.length > 1
    ? map.fitBounds(bounds, { padding: [50, 50] })
    : map.setView(bounds[0], 13);
};

const handleCloseModal = () => {
  showModal.value = false;
  emit("collapse");
};

onMounted(async () => {
  if (!process.client) return;

  const leaflet = await import("leaflet");
  L = leaflet.default;
  window.L = L;

  await import("leaflet-routing-machine");

  if (!map && mapRef.value && props.locations.length) {
    map = L.map(mapRef.value).setView(
      [props.locations[0].lat, props.locations[0].lon],
      12
    );

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
  }

  renderMarkers();
  drawFullRoute();
});

onBeforeUnmount(() => {
  routingControl && map?.removeControl(routingControl);
  markers.forEach((m) => map.removeLayer(m));
  map?.remove();
});

watch(
  () => props.locations,
  () => {
    renderMarkers();
    drawFullRoute();
  },
  { deep: true }
);

watch(
  () => props.expanded,
  () => {
    setTimeout(() => {
      map?.invalidateSize();
    }, 300);
  }
);
</script>

<style scoped>
.leaflet-container {
  z-index: 0;
}
</style>
