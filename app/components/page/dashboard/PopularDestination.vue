<script setup>
import { StarIcon } from "@hugeicons/core-free-icons";
import { useEmbla } from "@/composables/useEmbla";

const { viewportRef: popularViewport } = useEmbla({
  align: "start",
  loop: false,
});
</script>

<template>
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
              class="relative overflow-hidden rounded-lg aspect-square group cursor-pointer w-20 h-20"
            >
              <img
                src="https://images.unsplash.com/photo-1577717903315-1691ae25ab3f"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          <div class="flex-grow flex flex-col justify-between">
            <div>
              <div class="text-base font-semibold mb-1">Holiday to Bali</div>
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
      <div
        v-for="n in 2"
        :key="n"
        class="border border-outline rounded-[24px] flex p-2"
      >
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
    </div>
  </div>
</template>
