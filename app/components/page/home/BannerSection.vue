<template>
  <section class="py-16 sm:py-20 lg:py-[100px] md:mx-0 mx-5">
    <div
      class="relative rounded-2xl sm:rounded-3xl overflow-hidden w-full h-[260px] md:h-[420px]"
    >
      <!-- BG -->
      <img
        src="/images/home/hero-image.webp"
        alt="YourPacker CTA"
        class="absolute inset-0 w-full h-full object-cover object-center md:object-bottom"
      />

      <!-- Overlay: sedikit lebih gelap di mobile biar teks kontras -->
      <div class="absolute inset-0 bg-black/35 md:bg-black/25"></div>

      <!-- Konten -->
      <div class="absolute inset-0 grid place-items-center text-center px-4">
        <div class="max-w-[720px] mx-auto">
          <h2
            class="text-white font-semibold leading-tight text-[22px] sm:text-3xl md:text-5xl"
          >
            Let's Plan Your Amazing<br class="hidden sm:block" />
            Trip With Us
          </h2>

          <button
            class="group inline-flex items-center justify-center gap-2 w-max sm:w-auto px-5 sm:px-6 py-2.5 sm:py-3 mt-5 sm:mt-7 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition"
            aria-label="Start your AI journey"
          >
            <UiIcon :icon="SparklesIcon" />
            <span class="text-sm sm:text-base">Start your AI journey</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Safe area pad (iOS notch) -->
    <div class="h-[max(env(safe-area-inset-bottom),0px)] md:h-0"></div>
  </section>
</template>

<script setup>
import { SparklesIcon } from "@hugeicons/core-free-icons";
// no props needed
</script>
