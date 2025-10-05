<template>
  <section class="px-5 py-12 sm:py-16 lg:py-[100px] w-full">
    <!-- Header -->
    <div
      class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-[60px]"
    >
      <div class="space-y-2 sm:space-y-3">
        <h1
          class="font-semibold text-on-surface text-[28px] sm:text-[36px] lg:text-[48px] leading-tight"
        >
          Popular Destination
        </h1>
        <p
          class="text-on-surface-variant text-[15px] sm:text-[16px] lg:text-[18px]"
        >
          Explore popular destination and start planning your trip.
        </p>
      </div>

      <div class="mt-1">
        <UiButton
          button-type="black"
          :text="'Explore more'"
          icon-position="right"
          class="w-full sm:w-auto"
        />
      </div>
    </div>

    <!-- ROW 1 -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-4 sm:mb-5"
    >
      <div
        v-for="(d, i) in row1"
        :key="'r1-' + i"
        :class="['col-span-1', d.span]"
      >
        <div
          class="relative rounded-2xl lg:rounded-3xl overflow-hidden group cursor-pointer h-[240px] sm:h-[300px] lg:h-[390px]"
        >
          <!-- image -->
          <img
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-center lg:object-bottom transition-transform duration-500 group-hover:scale-105"
          />
          <!-- gradient -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent"
          ></div>
          <!-- action btn -->
          <button
            class="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 size-8 sm:size-9 rounded-full bg-white/85 hover:bg-white shadow-md grid place-items-center backdrop-blur transition"
            aria-label="Open"
          >
            <svg viewBox="0 0 24 24" class="size-4" fill="none">
              <path
                d="M7 17L17 7M9 7h8v8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <!-- text -->
          <div class="absolute bottom-0 left-0 p-4 sm:p-5 text-white">
            <h3 class="text-base sm:text-lg md:text-xl font-semibold">
              {{ d.title }}
            </h3>
            <p class="mt-1 text-white/85 text-xs sm:text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- ROW 2: grid 12 kolom di desktop (4 | 3 | 2) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
      <div
        v-for="(d, i) in row2"
        :key="'r2-' + i"
        :class="['col-span-1', d.span]"
      >
        <div
          class="relative rounded-2xl lg:rounded-3xl overflow-hidden group cursor-pointer h-[240px] sm:h-[300px] lg:h-[390px]"
        >
          <img
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-center lg:object-bottom transition-transform duration-500 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent"
          ></div>
          <button
            class="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 size-8 sm:size-9 rounded-full bg-white/85 hover:bg-white shadow-md grid place-items-center backdrop-blur transition"
            aria-label="Open"
          >
            <svg viewBox="0 0 24 24" class="size-4" fill="none">
              <path
                d="M7 17L17 7M9 7h8v8"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <div class="absolute bottom-0 left-0 p-4 sm:p-5 text-white">
            <h3 class="text-base sm:text-lg md:text-xl font-semibold">
              {{ d.title }}
            </h3>
            <p class="mt-1 text-white/85 text-xs sm:text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const IMG = "/images/home/popular-image.webp";

const row1 = [
  { title: "Tokyo, Japan", img: IMG, span: "lg:col-span-1" },
  { title: "Bali, Indonesia", img: IMG, span: "lg:col-span-2" },
  { title: "Bangkok, Thailand", img: IMG, span: "lg:col-span-1" },
];

const row2 = [
  { title: "Queenstown, New Zealand", img: IMG, span: "lg:col-span-5" },
  { title: "Istanbul, Türkiye", img: IMG, span: "lg:col-span-4" },
  { title: "Paris, France", img: IMG, span: "lg:col-span-3" },
];
</script>

<style lang="scss" scoped></style>
