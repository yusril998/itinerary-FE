<template>
  <section
    class="relative mx-3 md:mx-5 mt-5 mb-[60px] md:mb-[100px] overflow-hidden text-white rounded-2xl sm:rounded-3xl flex flex-col justify-between h-[calc(100vh-40px)]"
  >
    <!-- Background -->
    <NuxtImg
      src="/images/home/hero-image.webp"
      alt="AI Travel Planner Hero Image"
      width="1920"
      height="1080"
      preload
      fetchpriority="high"
      format="webp"
      class="absolute inset-0 -z-10 w-full h-full object-cover hero-bg"
      sizes="(max-width: 768px) 100vw, 1920px"
    />

    <!-- Overlay -->
    <div class="absolute inset-0 z-[2] pointer-events-none bg-[#05372C26]" />

    <!-- Top bar -->
    <div
      class="fade-up relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-[60px] pt-[18px] sm:pt-[26px] lg:pt-[30px] flex items-center justify-between gap-3"
    >
      <NuxtImg
        src="/images/icons/logo.webp"
        class="w-[125px] md:w-[203px] object-cover"
        alt="Logo"
        width="203"
        height="45"
      />

      <div class="flex items-center gap-2 sm:gap-3">
        <!-- Removed "Get App" and "Start Journey" link to profile -->
      </div>
    </div>

    <!-- Headline -->
    <div class="relative z-10 flex-1 flex items-center justify-center">
      <div class="text-center px-4 sm:px-6 lg:px-[60px] fade-in">
        <h1
          class="font-semibold leading-tight text-[clamp(32px,7vw,80px)] font-sora"
        >
          Travel Planning
          <br class="hidden md:block" />
          Made Easy With AI
        </h1>

        <p
          class="mt-4 sm:mt-6 opacity-95 text-[14px] sm:text-[17px] lg:text-[18px]"
        >
          AI takes care of the details, so you can focus on the adventure.
        </p>

        <div class="mt-6 sm:mt-8 flex justify-center">
          <button
            @click="$emit('start-planning')"
            class="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition"
          >
            <UiIcon :icon="SparklesIcon" />
            Start your AI journey
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { SparklesIcon } from "@hugeicons/core-free-icons";

defineEmits(["start-planning"]);
</script>

<style scoped>
.fade-in,
.fade-up {
  animation: none;
}

@media (hover: hover) and (pointer: fine) {
  .fade-in {
    animation: fadeIn 0.6s ease-out both;
  }

  .fade-up {
    animation: fadeUp 0.6s ease-out both;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(-32px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
