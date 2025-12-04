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
</script>

<template>
  <section>
    <div class="flex gap-7">
      <div class="flex-grow">
        <div class="text-xl font-semibold flex justify-between w-full mb-5">
          <span>Upcoming Trip</span>
          <div class="flex gap-3">
            <div
              class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
            >
              <UiIcon :icon="ArrowLeft01Icon" size="20" />
            </div>
            <div
              class="w-8 h-8 rounded-full border border-outline flex items-center justify-center cursor-pointer"
            >
              <UiIcon :icon="ArrowRight01Icon" size="20" />
            </div>
          </div>
        </div>

        <div class="flex gap-4">
          <div class="flex-1 rounded-[24px] border border-outline p-2">
            <div
              class="relative overflow-hidden rounded-2xl w-full aspect-[4/2] group cursor-pointer mb-2"
            >
              <NuxtImg
                src="https://images.unsplash.com/photo-1657788405193-c2039edaad6b"
                alt="destination"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div class="p-3">
              <div class="text-lg font-semibold mb-1">Holiday to Bali</div>
              <div
                class="flex text-on-surface-variant text-sm gap-2 items-center"
              >
                <span>2 days</span>
                <span class="text-base">•</span>
                <span>2 travelers</span>
                <span class="text-base">•</span>
                <span>Rp10.000.000</span>
              </div>
            </div>
          </div>
          <div class="flex-1 rounded-[24px] border border-outline p-2">
            <div
              class="relative overflow-hidden rounded-2xl w-full aspect-[4/2] group cursor-pointer mb-2"
            >
              <NuxtImg
                src="https://images.unsplash.com/photo-1604640091195-46bb876c4f22"
                alt="destination"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div class="p-3">
              <div class="text-lg font-semibold mb-1">Holiday to Belitung</div>
              <div
                class="flex text-on-surface-variant text-sm gap-2 items-center"
              >
                <span>3 days</span>
                <span class="text-base">•</span>
                <span>1 travelers</span>
                <span class="text-base">•</span>
                <span>Rp12.000.000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="w-1/3 flex-none border border-outline rounded-[24px]">
        <UiCalendar />
      </div>
    </div>

    <div class="flex gap-7 mt-7">
      <div class="flex-1">
        <div class="text-xl font-semibold flex justify-between w-full mb-5">
          <span>Trip Location</span>
        </div>
        <div class="rounded-[24px] overflow-hidden">
          <UiMap />
        </div>
      </div>
      <div class="flex-1">
        <div class="text-xl font-semibold flex justify-between w-full mb-5">
          <span>Popular Destination</span>
        </div>
        <div class="space-y-4">
          <div class="border border-outline rounded-[24px] flex p-2">
            <div class="flex-none">
              <div
                class="relative overflow-hidden rounded-2xl w-full aspect-square group cursor-pointer max-w-[200px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f"
                  alt="destination"
                  class="inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
                  alt="destination"
                  class="inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
