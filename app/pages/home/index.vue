<script setup>
import { useDashboard } from "@/composables/useDashboard";
import { useItinerary } from "@/composables/useItinerary";

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});

useHead({ title: "YourPacker | Home" });
const { getUpcomingTrips, getOnGoingTrips, upcomingTrips, ongoingTrips } =
  useDashboard();
const { getItineraryById } = useItinerary();

const mapMarkers = ref([]);
const itineraryDates = ref({});
const showDetailModal = ref(false);
const selectedTrip = ref(null);
const nearestOngoingTrip = ref(null);

onMounted(async () => {
  await Promise.all([getUpcomingTrips(), getOnGoingTrips()]);

  if (ongoingTrips.value?.length) {
    const today = new Date();

    const sorted = ongoingTrips.value
      .map((trip) => ({
        ...trip,
        diff: Math.abs(new Date(trip.start_date) - today),
      }))
      .sort((a, b) => a.diff - b.diff);

    nearestOngoingTrip.value = sorted[0] || null;
  }

  const new3Itinerary = upcomingTrips.value.slice(0, 3);
  const markers = [];

  for (const trip of new3Itinerary) {
    const uuid = trip.uuid;
    if (!uuid) continue;

    const itinerary = await getItineraryById(uuid);

    if (!itinerary || !itinerary.days) continue;

    itinerary.days.forEach((day) => {
      day.items.forEach((item) => {
        if (!item.lat || !item.lon) return;

        markers.push({
          lat: Number(item.lat),
          lon: Number(item.lon),
          category: item.category,
          title: item.title,
          address: item.address,
        });
      });
    });
  }

  mapMarkers.value = markers;

  const mapCalendars = {};

  upcomingTrips.value.forEach((item) => {
    if (!item.start_date || !item.end_date) return;

    const start = new Date(item.start_date);
    const end = new Date(item.end_date);

    let cursor = new Date(start);
    while (cursor <= end) {
      const key = cursor.toISOString().split("T")[0];
      if (!mapCalendars[key]) mapCalendars[key] = [];
      mapCalendars[key].push(item.uuid);

      cursor.setDate(cursor.getDate() + 1);
    }
  });

  itineraryDates.value = mapCalendars;
});

async function onCalendarSelect(payload) {
  const uuids = payload.uuids;

  if (!uuids || uuids.length === 0) return;

  const uuid = uuids[0];
  const trip = upcomingTrips.value.find((t) => t.uuid === uuid);

  selectedTrip.value = trip;
  showDetailModal.value = true;
}
</script>

<template>
  <section class="space-y-7">
    <div class="md:flex gap-7">
      <PageDashboardUpcomingTrip :upcomingTrips="upcomingTrips" />
      <PageDashboardCalendar
        :itineraryDates="itineraryDates"
        @update:modelValue="onCalendarSelect"
      />
    </div>

    <div class="md:flex gap-7">
      <PageDashboardMap :markers="mapMarkers" />
      <PageDashboardOnGoingTrip :trip="nearestOngoingTrip" />
    </div>

    <PageDashboardModalDetailItinerary
      v-model="showDetailModal"
      :trip="selectedTrip"
    />
  </section>
</template>
