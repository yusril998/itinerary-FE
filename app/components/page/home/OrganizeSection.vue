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
      <p class="text-m-regular text-on-surface-variant text-center">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore.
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
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.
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
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: HealtcareIcon,
    title: "Experiences",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: BedDoubleIcon,
    title: "Hotels",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: Dish02Icon,
    title: "Restaurants",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: Car01Icon,
    title: "Car Rental",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: AirplaneTakeOff01Icon,
    title: "Flights",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
]);
</script>

<style lang="scss" scoped></style>
3
