<template>
  <section class="py-[100px] px-5 w-full">
    <h1
      class="font-bold text-[48px] mb-[100px] max-w-[779px] mx-auto text-center"
    >
      What Makes YourPacker Different From Others
    </h1>
    <div class="flex items-center gap-5">
      <img
        src="/images/home/hero-image.webp"
        class="max-w-[400px] h-[472px] object-cover rounded-3xl"
        alt=""
      />
      <div class="grid grid-cols-1 gap-5">
        <div
          v-for="(item, index) in list"
          :key="index"
          class="p-6 border border-outline rounded-3xl w-full"
        >
          <div class="flex items-center gap-4 mb-3">
            <UiIcon :icon="item.name" size="32" class="text-primary" />
            <h1 class="heading-m font-semibold text-on-surface">
              {{ item.title }}
            </h1>
          </div>
          <p class="text-m-regular text-on-surface-variant">
            {{ item.subtitle }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  Note02Icon,
  UserGroup03Icon,
  Edit01Icon,
} from "@hugeicons/core-free-icons";

const list = ref([
  {
    name: Note02Icon,
    title: "Instant Itineraries",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: UserGroup03Icon,
    title: "Trips for Everyone",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: Edit01Icon,
    title: "Flexible Editing",
    subtitle:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
]);
</script>

<style lang="scss" scoped></style>
