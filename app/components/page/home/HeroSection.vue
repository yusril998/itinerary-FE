<template>
  <section
    ref="root"
    class="relative h-[867px] mx-5 mt-5 mb-[100px] overflow-hidden text-white rounded-3xl flex flex-col justify-between"
  >
    <!-- BG parallax -->
    <div
      ref="bg"
      class="absolute inset-0 -z-10 parallax-bg"
      :style="{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }"
    ></div>

    <!-- Overlay gelap -->
    <div class="absolute inset-0 z-0 bg-[#05372C26] pointer-events-none"></div>

    <!-- Top bar -->
    <div
      class="relative z-10 mx-auto w-full px-[60px] pt-[30px] flex items-center justify-between"
    >
      <div class="font-bold text-[34px]">YourPacker</div>
      <div class="flex items-center gap-3">
        <button
          class="px-5 py-3 rounded-full border text-s-bold font-semibold border-white/30 hover:bg-white/10 flex items-center gap-2"
        >
          <UiIcon :icon="SmartPhone02Icon" size="20" />
          Get app
        </button>
        <button
          class="px-5 py-3 rounded-full text-s-bold font-semibold bg-white text-gray-900 hover:opacity-90"
        >
          Sign up free
        </button>
      </div>
    </div>

    <!-- Headline (jadi flex-1, bukan h-full) -->
    <div
      class="relative z-10 max-w-[1100px] mx-auto px-4 flex-1 flex py-20 justify-center"
    >
      <div class="text-center max-w-4xl mx-auto">
        <h1 class="text-[80px] font-semibold leading-tight">
          Travel Planning<br class="hidden md:block" />
          Made Easy With AI
        </h1>
        <p class="mt-6 text-white text-[18px]">
          AI takes care of the details, so you can focus on the adventure.
        </p>
        <div class="mt-8 flex justify-center">
          <button
            @click="$router.push('/trip-management')"
            class="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition"
          >
            <UiIcon :icon="SparklesIcon" />
            <span>Start your AI journey</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Brand strip (tetap di dalam section, muncul di bawah) -->
    <div class="relative z-10 w-full">
      <div
        class="grid h-[96px] grid-cols-6 items-center gap-x-6 gap-y-4 bg-[#FFFFFF3D] backdrop-blur-md rounded-2xl px-6 py-4"
      >
        <img
          src="/images/icons/trip.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
        <img
          src="/images/icons/tiket.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
        <img
          src="/images/icons/uber.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
        <img
          src="/images/icons/air.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
        <img
          src="/images/icons/grab.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
        <img
          src="/images/icons/traveloka.webp"
          class="max-w-[120px] mx-auto max-h-[32px]"
          alt=""
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { SparklesIcon, SmartPhone02Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  image: { type: String, required: true }, // contoh: "/images/home/hero-image.webp"
  strength: { type: Number, default: 70 },
});

const root = ref(null);
const bg = ref(null);

let rafId = 0;
let ticking = false;
let active = true;

function applyParallax() {
  if (!active || !root.value || !bg.value) return;
  const rect = root.value.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const progress = 1 - (rect.top + rect.height) / (vh + rect.height);
  const offset = (progress - 0.5) * props.strength;
  bg.value.style.transform = `translateY(${offset.toFixed(2)}px) scale(1.06)`;
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  rafId = requestAnimationFrame(() => {
    ticking = false;
    applyParallax();
  });
}

let observer;

onMounted(() => {
  if (typeof window === "undefined") return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced) {
    if (bg.value) bg.value.style.transform = "scale(1.02)";
    active = false;
    return;
  }

  observer = new IntersectionObserver(
    (entries) => {
      const e = entries[0];
      active = e.isIntersecting;
      if (active) applyParallax();
    },
    { root: null, threshold: 0 }
  );
  if (root.value) observer.observe(root.value);

  applyParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  cancelAnimationFrame(rafId);
  if (observer && root.value) observer.unobserve(root.value);
});
</script>

<style scoped>
.parallax-bg {
  will-change: transform;
  transform: translateZ(0); /* iOS fix */
}
</style>
