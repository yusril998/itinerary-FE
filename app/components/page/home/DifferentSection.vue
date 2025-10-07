<template>
  <section class="px-6 py-[60px] sm:py-20 lg:py-[100px] w-full">
    <div class="mx-auto max-w-screen-xl">
      <h2
        class="font-bold text-center mx-auto mb-10 sm:mb-14 lg:mb-20 max-w-[779px] text-[clamp(28px,6vw,48px)] leading-tight"
      >
        What Makes YourPacker Different From Others
      </h2>

      <div class="flex md:flex-row flex-col-reverse gap-10 lg:gap-16">
        <!-- Image -->
        <div class="order-1">
          <img
            src="/images/home/hero-image.webp"
            alt="Travel planning hero illustration"
            class="w-full max-w-[480px] lg:max-w-[400px] lg:min-w-[400px] h-full lg:h-[472px] object-cover rounded-2xl lg:rounded-3xl mx-auto lg:mx-0"
            loading="lazy"
            decoding="async"
          />
          <!-- Jika pakai Nuxt Image:
          <NuxtImg src="/images/home/hero-image.webp" alt="..." width="400" height="472"
                   sizes="(max-width:1024px) 80vw, 400px"
                   class="w-full max-w-[480px] lg:max-w-[400px] h-auto lg:h-[472px] object-cover rounded-2xl lg:rounded-3xl mx-auto lg:mx-0" />
          -->
        </div>

        <!-- List cards -->
        <div class="order-2">
          <div class="grid grid-cols-1 md:grid-cols-1 gap-5">
            <div
              v-for="(item, index) in list"
              :key="index"
              class="p-5 sm:p-6 border border-outline rounded-2xl sm:rounded-3xl w-full bg-white/50 backdrop-blur-[2px] dark:bg-white/10 transition hover:shadow-lg hover:-translate-y-0.5"
            >
              <div class="flex items-center gap-3 sm:gap-4 mb-2.5 sm:mb-3">
                <UiIcon
                  :icon="item.name"
                  size="28"
                  class="text-primary shrink-0"
                />
                <h3
                  class="text-heading-xs md:text-heading-m font-semibold text-on-surface"
                >
                  {{ item.title }}
                </h3>
              </div>
              <p class="text-s md:text-m text-on-surface-variant">
                {{ item.subtitle }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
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
      "Enter your travel dates and destinations, and get a full plan while saving you hours, complete with flights, hotels, and activities.",
  },
  {
    name: UserGroup03Icon,
    title: "Trips for Everyone",
    subtitle:
      "Every traveler is unique, and your trip should be too. Our AI tailors each journey to your style, whether it’s a family getaway, a romantic escape, or a road trip, matching your pace and preferences perfectly.",
  },
  {
    name: Edit01Icon,
    title: "Flexible Editing",
    subtitle:
      "Swap activities, adjust transport, or upgrade your hotel with one click, your itinerary updates instantly.",
  },
]);
</script>

<style scoped>
/* Optional fallback jika utilitas belum ada */
.text-m-regular {
  font-size: 1rem;
  line-height: 1.6;
}
.heading-m {
  font-size: 1.125rem;
  line-height: 1.5;
}
</style>
