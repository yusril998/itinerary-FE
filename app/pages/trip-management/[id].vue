<template>
  <section class="grid grid-cols-2 gap-7">
    <div class="">
      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <h1 class="heading-s font-bold">Holiday to Bali</h1>
          <span class="text-m-regular text-on-surface-variant"
            >04 October - 05 October</span
          >
        </div>
        <div class="space-y-2">
          <h1 class="heading-s font-bold">Rp10.000.000</h1>
          <span class="text-m-regular text-on-surface-variant"
            >Cost in IDR (Rp)</span
          >
        </div>
      </div>
      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
        <TabsButton />

        <!-- drawer init and toggle -->
        <div class="text-center">
          <button
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
            type="button"
            data-drawer-target="drawer-right-example"
            data-drawer-show="drawer-right-example"
            data-drawer-placement="right"
            aria-controls="drawer-right-example"
          >
            Show right drawer
          </button>
        </div>

        <!-- drawer component -->
        <div
          id="drawer-right-example"
          class="fixed top-0 right-0 z-40 h-screen max-w-[680px] p-8 w-full overflow-y-auto transition-transform translate-x-full bg-white dark:bg-gray-800"
          tabindex="-1"
          aria-labelledby="drawer-right-label"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3"></div>
          </div>
        </div>
      </div>
      <TimelineDestinatonSection />
    </div>
    <Map />
  </section>
</template>

<script setup>
import TabsButton from "../../components/ui/TabsButton.vue";
import TimelineDestinatonSection from "../../components/page/trip/TimelineDestinatonSection.vue";
import Map from "../../components/ui/Map.vue";
definePageMeta({
  layout: "dashboard",
  headerTitle: "Trip Management",
});

const active = ref(0);

const tabs = [{ label: "Day 1" }, { label: "Day 2" }];
const list = [
  { type: "hotel", text: "Checking out of Mercure Kuta Bali" },
  {
    type: "destination",
    title: "Kuta Beach",
    timeText: "9:00 PM - 10:00 PM",
    priceText: "Rp500.000",
    distanceKm: 0.3,
    thumbnail: "/images/thumbs/kuta-beach.jpg",
  },
  {
    type: "destination",
    title: "Pudak Sari Unizu Hostel",
    timeText: "Arrival 12:00 PM (1 night)",
    priceText: "Rp500.000",
    distanceKm: 0.46,
  },
  {
    type: "destination",
    title: "Beachwalk Shopping Center",
    timeText: "6:30 PM - 8:00 PM",
    priceText: "Rp500.000",
    distanceKm: 0.46,
  },
];
</script>

<style lang="scss" scoped></style>
