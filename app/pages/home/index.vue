<script setup>
import { useDashboard } from "@/composables/useDashboard";

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});

useHead({ title: "YourPacker | Home" });

const { getUpcomingTrips, upcomingTrips } = useDashboard();

const itineraryDates = ref(new Set());

onMounted(async () => {
  await getUpcomingTrips();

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
      <PageDashboardUpcomingTrip />
      <PageDashboardCalendar :itineraryDates="itineraryDates" />
    </div>
    <div class="md:flex gap-7">
      <PageDashboardMap />
      <PageDashboardPopularDestination />
    </div>
  </section>
</template>
