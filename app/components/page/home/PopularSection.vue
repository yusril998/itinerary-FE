<template>
  <section class="py-[100px] px-5 w-full">
    <div class="flex items-start justify-between mb-[60px]">
      <div class="space-y-3">
        <h1 class="font-semibold text-[48px] text-on-surface">
          Popular Destination
        </h1>
        <p class="text-on-surface-variant text-[18px]">
          Explore popular destination and start planning your trip.
        </p>
      </div>
      <div class="mt-1">
        <UiButton
          button-type="black"
          :text="'Explore more'"
          icon-position="right"
        />
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-5">
      <div
        v-for="(d, i) in row1"
        :key="'r1-' + i"
        :class="['col-span-1', d.span]"
      >
        <div
          class="relative h-[390px] rounded-3xl overflow-hidden group cursor-pointer"
        >
          <!-- image -->
          <img
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
          />
          <!-- gradient -->
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent"
          ></div>
          <!-- action btn -->
          <button
            class="absolute top-3 right-3 size-9 rounded-full bg-white/85 hover:bg-white shadow-md grid place-items-center backdrop-blur transition"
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
          <div class="absolute bottom-0 left-0 p-5 text-white">
            <h3 class="text-lg md:text-xl font-semibold">{{ d.title }}</h3>
            <p class="mt-1 text-white/85 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- ROW 2: grid 9 kolom => 4 | 3 | 2 -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
      <div
        v-for="(d, i) in row2"
        :key="'r2-' + i"
        :class="['col-span-1', d.span]"
      >
        <div
          class="relative h-[390px] rounded-3xl overflow-hidden group cursor-pointer"
        >
          <img
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-transparent"
          ></div>
          <button
            class="absolute top-3 right-3 size-9 rounded-full bg-white/85 hover:bg-white shadow-md grid place-items-center backdrop-blur transition"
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
          <div class="absolute bottom-0 left-0 p-5 text-white">
            <h3 class="text-lg md:text-xl font-semibold">{{ d.title }}</h3>
            <p class="mt-1 text-white/85 text-sm">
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
