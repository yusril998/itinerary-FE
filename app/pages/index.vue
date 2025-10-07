<template>
  <ClientOnly>
    <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />
    <PageHomeHowItWorks />
    <PageHomeDifferentSection />
    <PageHomeOrganizeSection />
    <PageHomePopularSection />
    <PageHomeFaqSection />
    <PageHomeReviewSection />
    <PageHomeBannerSection />
    <LayoutFooter />
  </ClientOnly>
</template>

<script setup>
import { useHead } from "nuxt/app";

definePageMeta({
  layout: "blank",
});

useHead({
  title: "YourPacker | Travel PlanningMade Easy With AI",
});
</script>

<style scoped></style>
