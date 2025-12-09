<script setup>
import { ref, watch, nextTick, computed, watchEffect } from "vue";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { useEmbla } from "@/composables/useEmbla";
import { formatNumber } from "@/utils/format";

const props = defineProps({
  upcomingTrips: { type: Array, required: true },
  loading: { type: Boolean, default: false },
});

const { viewportRef: mobileRef, embla: mobileEmbla } = useEmbla({
  align: "start",
  loop: false,
});

const { viewportRef: desktopRef, embla: desktopEmbla } = useEmbla({
  align: "start",
  loop: false,
});

const isDesktopReady = computed(() => !!desktopEmbla());

const scrollPrevDesktop = () => desktopEmbla()?.scrollPrev();
const scrollNextDesktop = () => desktopEmbla()?.scrollNext();

const thumbnails = ref({});

watchEffect(async () => {
  const trips = props.upcomingTrips;
  if (!trips || trips.length === 0) return;

  const results = {};

  for (const trip of trips) {
    try {
      const query = trip.trip_name || "travel";

      const res = await $fetch(
        `/api/unsplash?query=${encodeURIComponent(query)}`
      );

      results[trip.uuid] = res?.image || null;
    } catch (e) {
      console.error("Failed to load Unsplash:", e);
      results[trip.uuid] = null;
    }
  }

  thumbnails.value = results;
});

watch(
  () => props.upcomingTrips,
  async () => {
    await nextTick();
    mobileEmbla()?.reInit();
    desktopEmbla()?.reInit();
  }
);
</script>

<template>
  <div class="md:w-[calc(66.66vw-234px)]">
    <div class="flex justify-between items-center mb-5">
      <h3 class="text-base md:text-xl font-semibold mt-4 md:mt-0">
        Upcoming Trip
      </h3>

      <div class="hidden md:flex gap-2">
        <button
          class="w-6 md:w-8 h-6 md:h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
          :class="
            !isDesktopReady || loading ? 'opacity-40 pointer-events-none' : ''
          "
          @click="scrollPrevDesktop"
        >
          <UiIcon :icon="ArrowLeft01Icon" class="w-4" />
        </button>

        <button
          class="w-6 md:w-8 h-6 md:h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
          :class="
            !isDesktopReady || loading ? 'opacity-40 pointer-events-none' : ''
          "
          @click="scrollNextDesktop"
        >
          <UiIcon :icon="ArrowRight01Icon" class="w-4" />
        </button>
      </div>
    </div>

    <div class="md:hidden overflow-hidden -mx-7 px-7">
      <div ref="mobileRef" class="embla">
        <div class="embla__container flex gap-3 pr-4">
          <template v-if="loading">
            <div class="text-sm text-on-surface-variant">
              Loading upcoming trip...
            </div>
          </template>

          <template v-else-if="upcomingTrips.length === 0">
            <div class="w-full flex items-center justify-center">
              <EmptyState
                text="No upcoming trip yet"
                width="100px"
                height="100px"
              />
            </div>
          </template>

          <template v-else>
            <div
              v-for="(trip, i) in upcomingTrips"
              :key="trip.uuid || i"
              class="embla__slide shrink-0 w-[80vw] rounded-xl border border-outline p-2"
            >
              <div
                class="flex gap-3"
                @click="$router.push(`/trip-management/${trip.uuid}`)"
              >
                <div
                  class="w-20 h-20 relative overflow-hidden rounded-lg flex-none"
                >
                  <NuxtImg
                    :src="
                      thumbnails[trip.uuid] ||
                      trip.cover_image ||
                      'https://images.unsplash.com/photo-1657788405193-c2039edaad6b'
                    "
                    class="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                <div class="flex-grow">
                  <div
                    class="text-sm md:text-lg font-semibold mb-1 line-clamp-2"
                  >
                    {{ trip.trip_name || "Untitled Trip" }}
                  </div>

                  <div
                    class="md:flex text-on-surface-variant text-sm gap-2 items-center"
                  >
                    <div class="flex gap-2 items-center">
                      <span
                        >{{ trip.total_days }}
                        {{ trip.total_days === 1 ? "Day" : "Days" }}</span
                      >
                      <span class="text-base">•</span>
                      <span>
                        {{ trip.who }}
                        {{ trip.who === 1 ? "Traveler" : "Travelers" }}
                      </span>
                    </div>

                    <div class="flex gap-2 items-center">
                      <span class="text-base hidden md:inline">•</span>
                      <span>Rp{{ trip.budget?.toLocaleString() }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div class="hidden md:block">
      <div ref="desktopRef" class="embla overflow-hidden">
        <div class="embla__container flex gap-4 px-0">
          <template v-if="loading">
            <div class="text-sm text-on-surface-variant">
              Loading upcoming trip...
            </div>
          </template>

          <template v-else-if="upcomingTrips.length === 0">
            <div class="w-full flex items-center justify-center h-[300px]">
              <EmptyState
                text="No upcoming trip yet"
                width="100px"
                height="100px"
              />
            </div>
          </template>

          <template v-else>
            <div
              v-for="(trip, i) in upcomingTrips"
              :key="trip.uuid || i"
              class="embla__slide shrink-0 basis-[calc(50%-8px)] rounded-xl md:rounded-[24px] border border-outline p-2 flex gap-3 md:block min-w-[80vw] md:min-w-auto"
            >
              <div
                class="relative overflow-hidden rounded-lg md:rounded-2xl md:aspect-[4/2] group cursor-pointer md:mb-2 w-20 h-20 md:w-full md:h-auto"
                @click="$router.push(`/trip-management/${trip.uuid}`)"
              >
                <NuxtImg
                  :src="
                    thumbnails[trip.uuid] ||
                    trip.cover_image ||
                    'https://images.unsplash.com/photo-1657788405193-c2039edaad6b'
                  "
                  alt="itinerary image"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div class="p-0 md:p-3">
                <div
                  class="text-base md:text-lg font-semibold mb-1 line-clamp-2"
                >
                  {{ trip.trip_name || "Untitled Trip" }}
                </div>

                <div
                  class="md:flex text-on-surface-variant text-sm gap-2 items-center"
                >
                  <div class="flex gap-2 items-center">
                    <span
                      >{{ trip.total_days }}
                      {{ trip.total_days === 1 ? "Day" : "Days" }}</span
                    >
                    <span class="text-base">•</span>
                    <span
                      >{{ trip.who }}
                      {{ trip.who === 1 ? "Traveler" : "Travelers" }}</span
                    >
                  </div>

                  <div class="flex gap-2 items-center">
                    <span class="text-base hidden md:inline">•</span>
                    <span>Rp{{ formatNumber(trip.budget) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
