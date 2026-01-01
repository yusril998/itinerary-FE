<template>
  <ClientOnly>
    <PageHomeHeroSection image="/images/home/hero-image.webp" :strength="600" />
  </ClientOnly>

  <div class="max-w-[1440px] mx-auto">
    <LazySection minHeight="400px">
      <ClientOnly>
        <PageHomeHowItWorks />
      </ClientOnly>
    </LazySection>

    <LazySection minHeight="400px">
      <ClientOnly>
        <PageHomeDifferentSection />
      </ClientOnly>
    </LazySection>

    <LazySection minHeight="400px">
      <ClientOnly>
        <PageHomeOrganizeSection />
      </ClientOnly>
    </LazySection>

    <LazySection minHeight="400px">
      <ClientOnly>
        <LazyPageHomePopularSection />
      </ClientOnly>
    </LazySection>
  </div>

  <LazySection minHeight="300px">
    <ClientOnly>
      <LazyPageHomeBannerSection />
    </ClientOnly>
  </LazySection>

  <LazySection minHeight="300px">
    <ClientOnly>
      <LazyLayoutFooter />
    </ClientOnly>
  </LazySection>
</template>

<script setup>
import LazySection from "~/components/global/LazySection.vue";
import { useHead } from "nuxt/app";

definePageMeta({ layout: "blank", ssr: false });

useHead({
  title: "YourPacker – AI Travel Planner & Smart Trip Itinerary Generator",
  link: [{ rel: "preload", as: "image", href: "/images/home/hero-image.webp" }],
});
</script>
