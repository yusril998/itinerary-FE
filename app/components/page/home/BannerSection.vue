<template>
  <section class="mb-[100px]">
    <div
      class="relative rounded-3xl overflow-hidden w-full h-[260px] md:h-[420px]"
    >
      <!-- BG image dari /public, tanpa props -->
      <img
        src="/images/home/hero-image.webp"
        alt="YourPacker CTA"
        class="absolute inset-0 w-full h-full object-cover object-bottom"
      />

      <!-- Overlay (boleh hapus kalau mau lebih terang) -->
      <div class="absolute inset-0 bg-black/25"></div>

      <!-- Konten tengah -->
      <div class="absolute inset-0 grid place-items-center text-center px-4">
        <div>
          <h2
            class="text-white font-semibold leading-tight text-2xl sm:text-3xl md:text-5xl"
          >
            Let's Plan Your Amazing<br class="hidden sm:block" />
            Trip With Us
          </h2>

          <button
            class="group inline-flex items-center gap-2 px-6 py-3 mt-7 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition"
          >
            <UiIcon :icon="SparklesIcon" />
            <span>Start your AI journey</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SparklesIcon } from "@hugeicons/core-free-icons";
// no props needed
</script>
