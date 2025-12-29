<template>
  <section
    ref="root"
    class="relative mx-3 md:mx-5 mt-5 mb-[60px] md:mb-[100px] overflow-hidden text-white rounded-2xl sm:rounded-3xl flex flex-col justify-between h-[calc(100vh-40px)]"
  >
    <!-- BG parallax -->
    <NuxtImg
      src="/images/home/hero-image.webp"
      alt="AI Travel Planner Hero Image"
      width="1920"
      height="1080"
      preload
      fetchpriority="high"
      format="webp"
      class="absolute inset-0 -z-10 w-full h-full object-cover parallax-bg"
    />

    <!-- Overlay: gradient -->
    <div
      class="absolute inset-0 z-[2] pointer-events-none bg-[#05372C26]"
    ></div>

    <!-- Top bar -->
    <div
      class="relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-[60px] pt-[18px] sm:pt-[26px] lg:pt-[30px] flex items-center justify-between gap-3"
      data-aos="fade-down"
      data-aos-duration="700"
      data-aos-once="true"
    >
      <NuxtImg
        src="/images/icons/logo-2.webp"
        class="w-[125px] md:w-[203px] object-cover"
        alt="Logo"
        width="203"
        height="auto"
      />

      <!-- Actions -->
      <div class="flex items-center gap-2 sm:gap-3">
        <button
          class="hidden cursor-pointer sm:inline-flex items-center gap-2 px-5 h-[48px] rounded-full border text-s-bold font-semibold border-white/30 hover:bg-white/10"
          @click="showComingSoon = true"
        >
          <UiIcon :icon="SmartPhone02Icon" size="20" />
          <span class="hidden md:inline">Get app</span>
          <span class="md:hidden">App</span>
        </button>

        <button
          v-if="isLoggedIn"
          @click="$router.push('/profile')"
          class="inline-flex items-center gap-2 px-5 h-[48px] rounded-full text-s-bold font-semibold bg-white text-gray-900 hover:opacity-90 cursor-pointer"
        >
          <span class="text-sm sm:text-base">Profile</span>
        </button>

        <button
          v-else
          @click="$router.push('/auth')"
          class="inline-flex items-center gap-2 px-5 h-[48px] rounded-full text-s-bold font-semibold bg-white text-gray-900 hover:opacity-90 cursor-pointer"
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
          class="text-center"
          data-aos="zoom-in"
          data-aos-duration="800"
          data-aos-delay="100"
          data-aos-once="true"
        >
          <h1
            class="font-semibold leading-tight text-[clamp(32px,7vw,80px)] font-sora"
          >
            Travel Planning
            <br class="hidden md:block" />
            Made Easy With AI
          </h1>
          <p
            class="mt-4 font-montserrat sm:mt-6 opacity-95 text-[14px] sm:text-[17px] lg:text-[18px]"
          >
            AI takes care of the details, so you can focus on the adventure.
          </p>

          <div class="mt-6 sm:mt-8 flex justify-center">
            <button
              @click="$router.push('/trip-management')"
              class="group inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-black font-medium shadow-lg hover:-translate-y-0.5 transition cursor-pointer"
            >
              <UiIcon :icon="SparklesIcon" />
              <span class="text-sm sm:text-base">Start your AI journey</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="h-[max(env(safe-area-inset-bottom),0px)]"></div>
    <PageComingSoon v-model="showComingSoon" />
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { SparklesIcon, SmartPhone02Icon } from "@hugeicons/core-free-icons";
import { useUserStore } from "@/stores/user";

const showComingSoon = ref(false);

const props = defineProps({
  image: { type: String, required: true },
  strength: { type: Number, default: 70 },
});

const root = ref(null);
const bg = ref(null);
const innerWidth = ref(1024);
const userStore = useUserStore();
const isLoggedIn = computed(() => !!userStore.user?.email);

const brands = [
  "/images/icons/trip.webp",
  "/images/icons/tiket.webp",
  "/images/icons/uber.webp",
  "/images/icons/air.webp",
  "/images/icons/grab.webp",
  "/images/icons/traveloka.webp",
];

const effectiveStrength = computed(() => {
  if (innerWidth.value < 640) return Math.round(props.strength * 0.35);
  if (innerWidth.value < 1024) return Math.round(props.strength * 0.6);
  return props.strength;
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

.no-scrollbar {
  scrollbar-width: none; /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome/Safari */
}
</style>
