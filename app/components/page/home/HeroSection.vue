<template>
  <section
    ref="root"
    class="relative mx-3 sm:mx-5 mt-4 mb-20 overflow-hidden text-white rounded-2xl sm:rounded-3xl flex flex-col justify-between min-h-[70svh] md:min-h-[80svh] xl:h-[867px]"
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

    <!-- Overlay: gradien halus atas-bawah -->
    <div
      class="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-[#031C17]/60 via-[#05372C26] to-[#031C17]/50"
      data-aos="fade-in"
      data-aos-duration="500"
      data-aos-once="true"
    ></div>

    <!-- Top bar -->
    <div
      class="relative z-10 w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-[60px] pt-[18px] sm:pt-[26px] lg:pt-[30px] flex items-center justify-between gap-3"
      data-aos="fade-down"
      data-aos-duration="700"
      data-aos-once="true"
    >
      <div class="font-bold text-2xl sm:text-[28px] lg:text-[34px]">
        YourPacker
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 sm:gap-3">
        <button
          class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border text-s-bold font-semibold border-white/30 hover:bg-white/10"
        >
          <UiIcon :icon="SmartPhone02Icon" size="20" />
          <span class="hidden md:inline">Get app</span>
          <span class="md:hidden">App</span>
        </button>
        <button
          @click="$router.push('/auth')"
          class="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-3 rounded-full text-s-bold font-semibold bg-white text-gray-900 hover:opacity-90"
        >
          <span class="text-sm sm:text-base">Sign up free</span>
        </button>
      </div>
    </div>

    <!-- Headline -->
    <div class="relative z-10 w-full flex-1 flex">
      <div
        class="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-[60px] py-10 sm:py-14 lg:py-20 flex items-center justify-center"
      >
        <div
          class="text-center max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto"
          data-aos="zoom-in"
          data-aos-duration="800"
          data-aos-delay="100"
          data-aos-once="true"
        >
          <h1 class="font-semibold leading-tight text-[clamp(32px,7vw,80px)]">
            Travel Planning
            <br class="hidden md:block" />
            Made Easy With AI
          </h1>
          <p
            class="mt-4 sm:mt-6 opacity-95 text-[15px] sm:text-[17px] lg:text-[18px]"
          >
            AI takes care of the details, so you can focus on the adventure.
          </p>

          <div class="mt-6 sm:mt-8 flex justify-center">
            <button
              @click="$router.push('/trip-management')"
              class="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition"
            >
              <UiIcon :icon="SparklesIcon" />
              <span class="text-sm sm:text-base">Start your AI journey</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Brand strip -->
    <div class="relative z-10 w-full">
      <div
        class="max-w-screen-xl mx-auto w-full px-4 sm:px-6 lg:px-[60px] pb-4 sm:pb-6"
      >
        <!-- Mobile: scrollable row -->
        <div
          class="md:hidden flex items-center gap-6 bg-white/25 backdrop-blur-md rounded-xl px-4 py-4 overflow-x-auto snap-x snap-mandatory no-scrollbar"
          aria-label="Partner brands"
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-once="true"
        >
          <img
            v-for="(item, i) in brands"
            :key="`m-${i}`"
            :src="item"
            class="h-8 w-auto shrink-0 snap-start"
            alt=""
            loading="lazy"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
            data-aos-duration="600"
            data-aos-once="true"
          />
        </div>

        <!-- Desktop: grid -->
        <div
          class="hidden md:grid h-[88px] lg:h-[96px] grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 items-center gap-x-6 gap-y-4 bg-[#FFFFFF3D] backdrop-blur-md rounded-2xl px-6 py-4"
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-once="true"
        >
          <img
            v-for="(item, i) in brands"
            :key="`d-${i}`"
            :src="item"
            class="max-w-[120px] mx-auto max-h-[32px]"
            alt=""
            loading="lazy"
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-once="true"
          />
        </div>
      </div>
    </div>

    <!-- Safe area pad untuk mobile -->
    <div class="h-[max(env(safe-area-inset-bottom),0px)]"></div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { SparklesIcon, SmartPhone02Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  image: { type: String, required: true }, // contoh: "/images/home/hero-image.webp"
  strength: { type: Number, default: 70 },
});

const root = ref(null);
const bg = ref(null);
const innerWidth = ref(1024);

const brands = [
  "/images/icons/trip.webp",
  "/images/icons/tiket.webp",
  "/images/icons/uber.webp",
  "/images/icons/air.webp",
  "/images/icons/grab.webp",
  "/images/icons/traveloka.webp",
];

// Kurangi kekuatan parallax di mobile/tablet
const effectiveStrength = computed(() => {
  if (innerWidth.value < 640) return Math.round(props.strength * 0.35); // sm
  if (innerWidth.value < 1024) return Math.round(props.strength * 0.6); // md
  return props.strength; // lg+
});

let rafId = 0;
let ticking = false;
let active = true;

function applyParallax() {
  if (!active || !root.value || !bg.value) return;
  const rect = root.value.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const progress = 1 - (rect.top + rect.height) / (vh + rect.height);
  const offset = (progress - 0.5) * effectiveStrength.value;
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

function onResize() {
  innerWidth.value = window.innerWidth || 1024;
  onScroll();
}

let observer;

onMounted(() => {
  if (typeof window === "undefined") return;

  innerWidth.value = window.innerWidth || 1024;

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
  window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onResize);
  cancelAnimationFrame(rafId);
  if (observer && root.value) observer.unobserve(root.value);
});
</script>

<style scoped>
.parallax-bg {
  will-change: transform;
  transform: translateZ(0);
}

/* sembunyikan scrollbar untuk row mobile brand strip */
.no-scrollbar {
  scrollbar-width: none; /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}
</style>
