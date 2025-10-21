<template>
  <section class="grid grid-cols-2 gap-7">
    <div>
      <div class="flex items-center justify-between mb-5">
        <div class="space-y-2">
          <h1 class="heading-s font-bold">Holiday to Bali</h1>
          <span class="text-m-regular text-on-surface-variant">
            04 October - 05 October
          </span>
        </div>
        <div class="space-y-2">
          <h1 class="heading-s font-bold">Rp10.000.000</h1>
          <span class="text-m-regular text-on-surface-variant">
            Cost in IDR (Rp)
          </span>
        </div>
      </div>

      <div class="space-y-5 mb-7">
        <UiTabs :tabs="tabs" v-model="active" />
        <TabsButton />

        <!-- Drawer -->
        <div class="text-center">
          <button
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2"
            type="button"
            data-drawer-target="drawer-right-example"
            data-drawer-show="drawer-right-example"
            data-drawer-placement="right"
            aria-controls="drawer-right-example"
          >
            Show right drawer
          </button>
        </div>
      </div>

      <TimelineDestinatonSection :items="list" />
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
    description:
      "Pantai Kuta merupakan salah satu destinasi wisata paling populer di Bali yang terkenal dengan pasir putihnya yang lembut, ombaknya yang cocok untuk berselancar, serta pemandangan matahari terbenam yang memukau. Terletak di kawasan strategis dekat bandara, pantai ini dikelilingi berbagai restoran, bar, dan pusat perbelanjaan yang menjadikannya tempat favorit bagi wisatawan lokal maupun mancanegara untuk bersantai dan menikmati suasana tropis Bali.",
  },
  {
    type: "destination",
    title: "Aston Kuta Hotel Bali",
    timeText: "Arrival 12:00 PM (1 night)",
    priceText: "Rp500.000",
    distanceKm: 0.46,
    description:
      "Aston Kuta Hotel & Residence adalah hotel modern yang terletak hanya beberapa menit dari Pantai Kuta dan Bandara Internasional Ngurah Rai. Hotel ini menawarkan kenyamanan dengan desain kontemporer, fasilitas lengkap seperti kolam renang, spa, dan restoran yang menyajikan hidangan lokal serta internasional. Dengan suasana yang tenang namun tetap dekat dengan pusat hiburan Kuta, Aston Kuta menjadi pilihan ideal untuk wisatawan yang mencari keseimbangan antara relaksasi dan kemudahan akses ke destinasi populer Bali.",
  },
  {
    type: "destination",
    title: "Sanur Beach",
    timeText: "6:30 PM - 8:00 PM",
    priceText: "Rp500.000",
    distanceKm: 0.46,
    description:
      "Pantai Sanur dikenal sebagai salah satu pantai tertua dan paling tenang di Bali, menawarkan suasana yang lebih santai dibandingkan kawasan Kuta. Pantai ini memiliki garis pantai panjang dengan air laut yang tenang, cocok untuk berenang, bersepeda di sepanjang jalan tepi pantai, atau menikmati matahari terbit yang indah. Dengan deretan kafe, hotel, dan perahu tradisional nelayan, Sanur memancarkan pesona klasik Bali yang memadukan budaya lokal dan kenyamanan modern.",
  },
];
</script>
