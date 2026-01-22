<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import MapDirection from "~/components/page/trip/MapDirection.vue";
import { formatNumber } from "@/utils/format";

import {
  Car01Icon,
  Motorbike01FreeIcons,
  RunningShoesIcon,
  Route03FreeIcons,
  Location01Icon,
  ArrowMoveUpLeftFreeIcons,
  ArrowMoveUpRightFreeIcons,
  RefreshFreeIcons,
  ArrowUp02Icon,
} from "@hugeicons/core-free-icons";

definePageMeta({
  layout: "dashboard",
  headerTitle: "Direction",
  backLink: true,
});

const route = useRoute();

const from = ref(null);
const to = ref(null);
const routeData = ref(null);
const baseVehicle = ref(null);
const baseCost = ref(0);

onMounted(() => {
  if (!process.client) return;

  const raw = localStorage.getItem("tripResponse");
  if (!raw) return;

  const trip = JSON.parse(raw);
  const targetUuid = route.params.id;

  for (const day of trip.days) {
    for (let i = 0; i < day.items.length; i++) {
      const item = day.items[i];
      if (item.uuid === targetUuid) {
        from.value = item;
        to.value = day.items[i + 1] || null;

        baseVehicle.value = item.vehicle;
        baseCost.value = Number(item.transportation_cost_estimate || 0);
        return;
      }
    }
  }
});

const selectedMode = computed(() => {
  if (!baseVehicle.value || baseVehicle.value === "-") return "car";
  if (baseVehicle.value === "motor") return "motor";
  return "car";
});

const ready = computed(() => !!routeData.value);

const readyMap = computed(() => {
  return (
    from.value &&
    to.value &&
    from.value.lat &&
    from.value.lon &&
    to.value.lat &&
    to.value.lon
  );
});

const getStepIcon = (step) => {
  const t = step.instruction.toLowerCase();
  if (t.includes("u-turn")) return RefreshFreeIcons;
  if (t.includes("left")) return ArrowMoveUpLeftFreeIcons;
  if (t.includes("right")) return ArrowMoveUpRightFreeIcons;
  if (t.includes("arrived")) return Location01Icon;
  return ArrowUp02Icon;
};

const openInGoogleMaps = () => {
  if (!from.value || !to.value) return;

  const origin = `${from.value.lat},${from.value.lon}`;
  const destination = `${to.value.lat},${to.value.lon}`;

  const mode =
    selectedMode.value === "motor"
      ? "motorcycle"
      : selectedMode.value === "walk"
      ? "walking"
      : "driving";

  window.open(
    `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=${mode}`,
    "_blank"
  );
};
</script>

<template>
  <section class="gap-7 relative">
    <div class="fixed inset-0 z-1 flex justify-start pointer-events-none">
      <div
        class="relative bg-white max-md:w-full md:w-[400px] md:max-w-[90%] h-full py-4 px-4 md:px-7 border-l border-outline flex flex-col transform transition-transform duration-300 ease-in-out md:mt-[86px] max-md:mt-[360px] pointer-events-auto ml-[var(--sidebar-width)] transition-[margin] duration-300 no-scrollbar overflow-y-auto z-0 pb-32"
      >
        <div class="bg-white p-5 rounded-xl border border-outline h-fit">
          <h2 class="text-sm md:text-base font-semibold mb-4 flex gap-3">
            <UiIcon :icon="Route03FreeIcons" size="22" class="text-primary" />
            Start & Destination
          </h2>

          <div class="flex gap-3 border-b border-outline pb-4">
            <div>
              <div
                class="w-4 h-4 rounded-full border-2 border-primary mt-3 ml-1"
              />
              <div
                class="border-r-2 border-surface border-dashed h-7 my-2 w-3"
              />
              <UiIcon :icon="Location01Icon" size="22" class="text-primary" />
            </div>
            <div class="w-full">
              <div
                class="border border-outline rounded-lg p-3 text-xs md:text-sm mb-3"
              >
                {{ from?.name }}
              </div>
              <div
                class="border border-outline rounded-lg p-3 text-xs md:text-sm"
              >
                {{ to?.name }}
              </div>
            </div>
          </div>

          <div
            v-if="ready && routeData.dataByMode[selectedMode]"
            class="mt-5 space-y-3 text-xs md:text-sm"
          >
            <p
              class="capitalize text-sm md:text-base font-semibold flex gap-3 items-center"
            >
              <UiIcon
                :icon="
                  selectedMode === 'car'
                    ? Car01Icon
                    : selectedMode === 'motor'
                    ? Motorbike01FreeIcons
                    : RunningShoesIcon
                "
                class="text-primary"
                size="22"
              />
              By {{ selectedMode }}
            </p>

            <p class="flex justify-between">
              Estimated Time :
              <span class="font-semibold">
                {{
                  Math.ceil(routeData.dataByMode[selectedMode].totalTime / 60)
                }}
                mins
              </span>
            </p>

            <p class="flex justify-between">
              Distance :
              <span class="font-semibold">
                {{
                  (
                    routeData.dataByMode[selectedMode].totalDistance / 1000
                  ).toFixed(2)
                }}
                km
              </span>
            </p>

            <p class="flex justify-between">
              Estimated Cost :
              <span class="font-semibold">
                {{ formatNumber(routeData.dataByMode[selectedMode].price) }}
              </span>
            </p>
          </div>
        </div>

        <div v-if="ready" class="mt-5">
          <h3 class="font-semibold mb-3 text-base md:text-lg">
            Route Overview
          </h3>
          <ol class="list-decimal list-inside space-y-3 text-sm">
            <li
              v-for="(step, i) in routeData.dataByMode[selectedMode].steps"
              :key="i"
              class="flex gap-3"
            >
              <UiIcon
                :icon="getStepIcon(step)"
                size="24"
                class="text-primary mt-1 flex-none"
              />
              <div class="flex-grow text-sm md:text-base">
                <span class="font-medium">{{ step.instruction }}</span>

                <div class="flex w-full gap-2 items-center">
                  <div class="text-inverse-surface text-sm flex-none">
                    {{ step.distance }}m
                  </div>
                  <div class="border-b border-gray-200 flex-grow mt-1"></div>
                </div>
              </div>
            </li>
          </ol>

          <button
            class="hidden w-full flex items-center justify-center gap-3 border border-neutral-on-surface rounded-full py-3 font-semibold transition text-sm cursor-pointer mt-5"
            @click="openInGoogleMaps"
          >
            <NuxtImg
              src="/icons/google-maps.svg"
              alt="Google Maps icon"
              width="20"
              height="20"
            />
            Open in Google Maps
          </button>
        </div>
      </div>
    </div>

    <div class="fixed top-[86px] right-0 h-[calc(100vh-86px)] w-[100vw]">
      <MapDirection
        v-if="readyMap"
        :from="from"
        :to="to"
        :base-cost="baseCost"
        @route-data="routeData = $event"
      />
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>
