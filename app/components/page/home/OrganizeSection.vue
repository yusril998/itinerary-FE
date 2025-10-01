<template>
  <section class="py-[100px] px-5 w-full">
    <div class="flex flex-col gap-3 items-center justify-center mb-[60px]">
      <h1 class="font-bold text-[48px] max-w-[779px] text-center">
        Organize it All in One Place
      </h1>
      <p class="text-m-regular text-on-surface-variant">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore.
      </p>
    </div>
    <div class="grid grid-cols-3 gap-5">
      <div
        v-for="(item, index) in list"
        :key="index"
        class="p-6 w-full bg-surface-tint rounded-3xl"
      >
        <UiIcon :icon="item.name" class="text-primary mb-4" size="32" />
        <div class="space-y-2">
          <h1 class="heading-m font-semibold text-on-surface">
            {{ item.title }}
          </h1>
          <span class="text-m-regular text-on-surface-variant"
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor.</span
          >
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
