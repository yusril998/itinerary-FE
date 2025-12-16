<template>
  <ClientOnly>
    <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />
    <div class="max-w-[1440px] mx-auto">
      <PageHomeHowItWorks />
      <PageHomeDifferentSection />
      <PageHomeOrganizeSection />
      <PageHomePopularSection />
      <PageHomeFaqSection />
      <PageHomeReviewSection />
    </div>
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
