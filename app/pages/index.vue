<template>
  <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />

  <div class="max-w-[1440px] mx-auto">
    <PageHomeHowItWorks />
    <PageHomeDifferentSection />
    <PageHomeOrganizeSection />

    <LazyPageHomePopularSection />
    <LazyPageHomeFaqSection />
    <LazyPageHomeReviewSection />
  </div>

  <LazyPageHomeBannerSection />
  <LazyLayoutFooter />
</template>

<script setup>
import { useHead } from "nuxt/app";

definePageMeta({
  layout: "blank",
});

useHead({
  title: "YourPacker – AI Travel Planner & Smart Trip Itinerary Generator",
  link: [{ rel: "preload", as: "image", href: "/images/home/hero-image.webp" }],
});
</script>

<style scoped></style>
