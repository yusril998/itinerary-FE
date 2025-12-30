<template>
  <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />

  <div class="max-w-[1440px] mx-auto">
    <LazySection minHeight="400px">
      <PageHomeHowItWorks />
    </LazySection>

    <LazySection minHeight="400px">
      <PageHomeDifferentSection />
    </LazySection>

    <LazySection minHeight="400px">
      <PageHomeOrganizeSection />
    </LazySection>

    <LazySection minHeight="400px">
      <LazyPageHomePopularSection />
    </LazySection>
  </div>

  <LazySection minHeight="300px">
    <LazyPageHomeBannerSection />
  </LazySection>

  <LazySection minHeight="300px">
    <LazyLayoutFooter />
  </LazySection>
</template>

<script setup>
import LazySection from "~/components/global/LazySection.vue";
import { useHead } from "nuxt/app";

definePageMeta({ layout: "blank" });

useHead({
  title: "YourPacker – AI Travel Planner & Smart Trip Itinerary Generator",
  link: [{ rel: "preload", as: "image", href: "/images/home/hero-image.webp" }],
});
</script>
