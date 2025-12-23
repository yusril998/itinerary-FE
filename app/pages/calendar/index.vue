<script setup>
import { ref, onMounted } from "vue";
import { useItinerary } from "@/composables/useItinerary";

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
  headerTitle: "Calendar",
});

useHead({
  title: "YourPacker | Calendar",
});

const tabActive = ref(0);
const tabList = [{ label: "Weekly" }, { label: "Monthly" }];

const { itineraries, getItineraries, loading } = useItinerary();

onMounted(() => {
  getItineraries(1, 100);
});
</script>

<template>
  <section>
    <UiTabs :tabs="tabList" v-model="tabActive" :isMobileFull="true" />

    <div v-if="tabActive === 0" class="mt-6">
      <PageCalendarWeekly :itineraries="itineraries" />
    </div>

    <div v-if="tabActive === 1" class="mt-6">
      <PageCalendarMonthly :itineraries="itineraries" />
    </div>
  </section>
</template>
