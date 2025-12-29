<template>
  <section class="px-6 py-[60px] sm:py-16 lg:py-[100px] w-full">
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
          class="text-on-surface-variant text-[14px] font-montserrat sm:text-[16px] lg:text-[18px]"
        >
          Explore popular destination and start planning your trip.
        </p>
      </div>

      <div class="mt-1">
        <UiButton
          button-type="black"
          :text="'Explore more'"
          icon-position="right"
          class="w-max sm:w-auto"
          @click="showComingSoon = true"
        />
      </div>
    </div>

    <!-- ROW 1 -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-4 sm:mb-5"
    >
      <div v-for="(d, i) in row1" :key="'r1-' + i" :class="[d.span]">
        <div
          class="relative rounded-2xl lg:rounded-3xl overflow-hidden group cursor-pointer h-[240px] sm:h-[300px] lg:h-[390px]"
          @click="showComingSoon = true"
        >
          <!-- image -->
          <NuxtImg
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-center lg:object-bottom transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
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
            <h2 class="text-base sm:text-lg md:text-xl font-semibold">
              {{ d.title }}
            </h2>
            <p class="mt-1 text-white/85 text-xs sm:text-sm">
              {{ d.description }}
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
        :class="[d.span]"
        @click="showComingSoon = true"
      >
        <div
          class="relative rounded-2xl lg:rounded-3xl overflow-hidden group cursor-pointer h-[240px] sm:h-[300px] lg:h-[390px]"
        >
          <NuxtImg
            :src="d.img"
            :alt="d.title"
            class="absolute inset-0 w-full h-full object-cover object-center lg:object-bottom transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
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
            <h2 class="text-base sm:text-lg md:text-xl font-semibold">
              {{ d.title }}
            </h2>
            <p class="mt-1 text-white/85 text-xs sm:text-sm">
              {{ d.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <PageComingSoon v-model="showComingSoon" />
  </section>
</template>

<script setup>
const IMG1 = "/images/home/popular-image-1.webp";
const IMG2 = "/images/home/popular-image-2.webp";
const IMG3 = "/images/home/popular-image-3.webp";
const IMG4 = "/images/home/popular-image-4.webp";
const IMG5 = "/images/home/popular-image-5.webp";
const IMG6 = "/images/home/popular-image-6.webp";
import { ref } from "vue";

const showComingSoon = ref(false);

const row1 = [
  {
    title: "Tokyo, Japan",
    img: IMG1,
    span: "lg:col-span-1",
    description:
      "Experience vibrant city life, rich traditions, and unforgettable",
  },
  {
    title: "Bali, Indonesia",
    img: IMG2,
    span: "lg:col-span-2",
    description:
      "Discover serene beaches, spiritual temples, lush landscapes, and unique cultural experiences in Bali.",
  },
  {
    title: "Bangkok, Thailand",
    img: IMG3,
    span: "lg:col-span-1",
    description:
      "Enjoy flavorful street food, lively markets, and sacred temples.",
  },
];

const row2 = [
  {
    title: "Queenstown, New Zealand",
    img: IMG4,
    span: "lg:col-span-5",
    description:
      "Explore thrilling outdoor activities, breathtaking scenery, and charming towns.",
  },
  {
    title: "Istanbul, Türkiye",
    img: IMG5,
    span: "lg:col-span-4",
    description:
      "Immerse in historic architecture, vibrant bazaars, and rich flavors.",
  },
  {
    title: "Paris, France",
    img: IMG6,
    span: "lg:col-span-3",
    description: "Experience romantic streets, iconic landmarks, and artistic ",
  },
];
</script>

<style lang="scss" scoped></style>
