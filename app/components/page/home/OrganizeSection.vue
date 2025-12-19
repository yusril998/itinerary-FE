<template>
  <section class="px-6 py-[60px] sm:py-16 lg:py-[100px] w-full">
    <!-- Header -->
    <div
      class="flex flex-col gap-3 items-center justify-center mb-10 sm:mb-14 lg:mb-[60px]"
    >
      <h1
        class="font-bold text-center max-w-[779px] text-[28px] sm:text-[36px] lg:text-[48px] leading-tight"
      >
        Organize it All in One Place
      </h1>
      <p
        class="text-on-surface-variant text-[14px] font-montserrat sm:text-[16px] lg:text-[18px] text-center"
      >
        Powered by AI to plan, optimize, and personalize your travel
        effortlessly.
      </p>
    </div>

    <!-- Grid cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      <div
        v-for="(item, index) in list"
        :key="index"
        class="w-full bg-surface-tint rounded-2xl lg:rounded-3xl p-5 sm:p-6"
      >
        <UiIcon
          :icon="item.name"
          class="text-primary mb-3 sm:mb-4 size-6 md:size-8"
        />
        <div class="space-y-1.5 sm:space-y-2">
          <h1
            class="text-heading-xs md:text-heading-m font-semibold text-on-surface"
          >
            {{ item.title }}
          </h1>
          <span class="text-s md:text-m font-normal text-on-surface-variant">
            {{ item.subtitle }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  UserRoadsideIcon,
  HealtcareIcon,
  BedDoubleIcon,
  Dish02Icon,
  Car01Icon,
  AirplaneTakeOff01Icon,
} from "@hugeicons/core-free-icons";

const list = ref([
  {
    name: UserRoadsideIcon,
    title: "Tours",
    subtitle: "Discover local insights and hidden gems wherever you go.",
  },
  {
    name: HealtcareIcon,
    title: "Experiences",
    subtitle: "Book the experiences you love and create unforgettable moments.",
  },
  {
    name: BedDoubleIcon,
    title: "Hotels",
    subtitle: "Enjoy top-rated hotels worldwide without breaking the bank.",
  },
  {
    name: Dish02Icon,
    title: "Restaurants",
    subtitle: "Reserve a spot at the most sought-after dining places.",
  },
  {
    name: Car01Icon,
    title: "Car Rental",
    subtitle: "Find great offers on all kinds of rides and start your journey.",
  },
  {
    name: AirplaneTakeOff01Icon,
    title: "Flights",
    subtitle: "Check live flight prices to any destination you’re dreaming of.",
  },
]);
</script>

<style lang="scss" scoped></style>
3
