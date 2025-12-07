<script setup>
import { useDashboard } from "@/composables/useDashboard";
import { useItinerary } from "@/composables/useItinerary";

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});

useHead({ title: "YourPacker | Home" });

const { getUpcomingTrips, upcomingTrips } = useDashboard();
const { getItineraryById } = useItinerary();

const mapMarkers = ref([]);

const itineraryDates = ref(new Set());

onMounted(async () => {
  await getUpcomingTrips();

  const new3Itienerary = upcomingTrips.value.slice(0, 3);

  const markers = [];

  for (const trip of new3Itienerary) {
    const uuid = trip.uuid;
    if (!uuid) continue;

    const itinerary = await getItineraryById(uuid);
    console.log("Itinerary:", itinerary);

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

  const set = new Set();
  upcomingTrips.value.forEach((item) => {
    if (!item.start_date || !item.end_date) return;

    const start = new Date(item.start_date);
    const end = new Date(item.end_date);

    let cursor = new Date(start);
    while (cursor <= end) {
      set.add(cursor.toISOString().split("T")[0]);
      cursor.setDate(cursor.getDate() + 1);
    }
  });

  itineraryDates.value = set;
});
</script>

<template>
  <section class="space-y-7">
    <div class="md:flex gap-7">
      <PageDashboardUpcomingTrip :upcomingTrips="upcomingTrips" />
      <PageDashboardCalendar :itineraryDates="itineraryDates" />
    </div>

    <div class="md:flex gap-7">
      <PageDashboardMap :markers="mapMarkers" />
      <PageDashboardPopularDestination />
    </div>
  </section>
</template>
