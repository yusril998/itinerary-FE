<script setup>
definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
});

useHead({
  title: "YourPacker | Home",
});

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  StarIcon,
} from "@hugeicons/core-free-icons";
import { useEmbla } from "@/composables/useEmbla";

const { viewportRef, embla } = useEmbla({
  align: "start",
  loop: false,
});

const { viewportRef: popularViewport, embla: popularEmbla } = useEmbla({
  align: "start",
  loop: false,
});

const scrollPrev = () => embla()?.scrollPrev();
const scrollNext = () => embla()?.scrollNext();
</script>

<template>
  <section>
    <div class="md:flex gap-7">
      <div class="md:w-[calc(66.66vw-234px)]">
        <div
          class="text-base md:text-xl font-semibold flex justify-between w-full mb-5"
        >
          <span>Upcoming Trip</span>

          <div class="flex gap-2 md:gap-3">
            <div
              class="w-6 md:w-8 h-6 md:h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
              @click="scrollPrev"
            >
              <UiIcon :icon="ArrowLeft01Icon" class="w-4 md:w-5" />
            </div>
            <div
              class="w-6 md:w-8 h-6 md:h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
              @click="scrollNext"
            >
              <UiIcon :icon="ArrowRight01Icon" class="w-4 md:w-5" />
            </div>
          </div>
        </div>

        <div
          ref="viewportRef"
          class="overflow-hidden -mx-5 md:-mx-0 pl-5 md:pl-0"
        >
          <div class="flex gap-3">
            <div
              class="flex-[0_0_calc(50%-15px)] rounded-xl md:rounded-[24px] border border-outline p-2 flex gap-3 md:block min-w-[80vw] md:min-w-auto"
              v-for="n in 10"
              :key="n"
              :class="n !== 1 ? 'ml-2' : ''"
            >
              <div
                class="relative overflow-hidden rounded-lg md:rounded-2xl md:aspect-[4/2] group cursor-pointer md:mb-2 w-20 h-20 md:w-full md:h-auto"
              >
                <NuxtImg
                  src="https://images.unsplash.com/photo-1657788405193-c2039edaad6b"
                  alt="destination"
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div class="p-0 md:p-3">
                <div class="text-base md:text-lg font-semibold mb-1">
                  Holiday to Bali
                </div>
                <div
                  class="md:flex text-on-surface-variant text-sm gap-2 items-center"
                >
                  <div class="flex gap-2 items-center">
                    <span>2 days</span>
                    <span class="text-base">•</span>
                    <span>2 travelers</span>
                  </div>
                  <div class="flex gap-2 items-center">
                    <span class="text-base hidden md:inline">•</span>
                    <span>Rp10.000.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="md:w-1/3 flex-none border border-outline rounded-xl md:rounded-[24px] mt-4 md:mt-0"
      >
        <UiCalendar />
      </div>
    </div>

    <div class="md:flex gap-7 mt-7">
      <div class="flex-1">
        <div
          class="text-base md:text-xl font-semibold flex justify-between w-full mb-3 md:mb-5"
        >
          <span>Trip Location</span>
        </div>
        <div class="rounded-xl md:rounded-[24px] overflow-hidden">
          <UiMap />
        </div>
      </div>

      <div class="flex-1">
        <div
          class="text-base md:text-xl font-semibold w-full mb-3 md:mb-5 mt-5 md:mt-0"
        >
          <span>Popular Destination</span>
        </div>

        <div class="md:hidden overflow-hidden -mx-7 pl-7" ref="popularViewport">
          <div class="flex gap-3">
            <div
              v-for="n in 5"
              :key="n"
              class="flex-[0_0_calc(50%-15px)] border border-outline rounded-xl md:rounded-[24px] flex gap-2 p-2 min-w-[80vw] md:min-w-auto"
              :class="n !== 1 ? 'ml-2' : ''"
            >
              <div class="flex-none max-w-[100px]">
                <div
                  class="relative overflow-hidden rounded-lg aspect-square group cursor-pointer w-20 h-20 md:w-full md:h-auto"
                >
                  <img
                    src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f"
                    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div class="flex-grow flex flex-col justify-between">
                <div>
                  <div class="text-base font-semibold mb-1">
                    Holiday to Bali
                  </div>
                  <div class="text-on-surface-variant text-xs">
                    Lorem ipsum dolo..
                  </div>
                </div>
                <div class="flex items-center">
                  <div class="flex-grow flex gap-2 text-sm">
                    <span class="flex gap-1 font-medium">
                      <UiIcon :icon="StarIcon" size="18" /> 4.5
                    </span>
                    <span>•</span>
                    <span class="text-inverse-surface">45k reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="hidden md:block space-y-4">
          <div class="border border-outline rounded-[24px] flex p-2">
            <div class="flex-none">
              <div
                class="relative overflow-hidden rounded-2xl w-full aspect-square group cursor-pointer max-w-[200px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <div class="flex-grow p-5 pb-3 flex flex-col justify-between">
              <div>
                <div class="text-lg font-semibold mb-1">Holiday to Bali</div>
                <div class="text-on-surface-variant">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </div>
              </div>
              <div class="flex items-center">
                <div class="flex-grow flex gap-2">
                  <span class="flex gap-2 font-medium">
                    <UiIcon :icon="StarIcon" size="20" />
                    4.5
                  </span>
                  <span>•</span>
                  <span class="text-inverse-surface">45k reviews</span>
                </div>
                <div class="flex-none">
                  <div
                    class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer text-2xl"
                  >
                    +
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="border border-outline rounded-[24px] flex p-2">
            <div class="flex-none">
              <div
                class="relative overflow-hidden rounded-2xl w-full aspect-square group cursor-pointer max-w-[200px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1607427225127-a4ae1d4b050c"
                  class="w-full h-full object-cover"
                />
              </div>
            </div>
            <div class="flex-grow p-5 pb-3 flex flex-col justify-between">
              <div>
                <div class="text-lg font-semibold mb-1">
                  Holiday to Pulau Komodo
                </div>
                <div class="text-on-surface-variant">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </div>
              </div>
              <div class="flex items-center">
                <div class="flex-grow flex gap-2">
                  <span class="flex gap-2 font-medium">
                    <UiIcon :icon="StarIcon" size="20" />
                    4.5
                  </span>
                  <span>•</span>
                  <span class="text-inverse-surface">45k reviews</span>
                </div>
                <div class="flex-none">
                  <div
                    class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer text-2xl"
                  >
                    +
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
