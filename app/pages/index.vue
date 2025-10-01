<template>
  <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />
  <PageHomeHowItWorks />
  <PageHomeDifferentSection />
  <PageHomeOrganizeSection />
  <PageHomePopularSection />
  <PageHomeFaqSection />
  <PageHomeReviewSection />
  <PageHomeBannerSection />
</template>

<script setup>
definePageMeta({
  layout: "blank",
});
</script>

<style scoped></style>
