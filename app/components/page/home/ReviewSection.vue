<template>
  <section class="px-6 py-[60px] sm:py-16 lg:py-[100px] w-full">
    <!-- Header -->
    <div
      class="flex flex-col gap-3 items-center justify-center mb-10 lg:mb-[60px]"
    >
      <h1
        class="font-bold max-w-[779px] text-center leading-normal text-[28px] sm:text-[36px] lg:text-[48px]"
      >
        What Travelers Says About YourPacker
      </h1>
      <p
        class="text-on-surface-variant text-[14px] font-montserrat sm:text-[16px] lg:text-[18px] max-w-[560px] text-center px-2"
      >
        Hear from real users who’ve transformed the way they travel with our AI.
      </p>
    </div>

    <div class="flex items-center justify-between mb-3 sm:mb-4">
      <!-- dots -->
      <div class="flex items-center gap-2 sm:gap-2.5">
        <button
          v-for="n in pages"
          :key="n"
          @click="goTo(n - 1)"
          class="rounded-full transition-all h-1 sm:h-1.5"
          :class="[
            'bg-black/20',
            index === n - 1
              ? 'w-7 sm:w-8 bg-black/70'
              : 'w-3.5 sm:w-4 hover:bg-black/40',
          ]"
          aria-label="Go to slide"
        />
      </div>

      <!-- arrows -->
      <div class="flex items-center gap-1.5 sm:gap-2">
        <button
          class="size-7 sm:size-8 rounded-full border border-black/10 grid place-items-center hover:bg-black/5 disabled:opacity-40"
          @click="prev"
          :disabled="index === 0"
          aria-label="Previous"
        >
          <svg viewBox="0 0 24 24" class="size-4" fill="none">
            <path
              d="M15 6l-6 6 6 6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button
          class="size-7 sm:size-8 rounded-full border border-black/10 grid place-items-center hover:bg-black/5 disabled:opacity-40"
          @click="next"
          :disabled="index >= pages - 1"
          aria-label="Next"
        >
          <svg viewBox="0 0 24 24" class="size-4" fill="none">
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>

    <div class="sm:hidden">
      <div class="flex flex-col" :style="{ gap: gap + 'px' }">
        <article
          v-for="(t, i) in items.slice(
            index * mobilePerPage,
            index * mobilePerPage + mobilePerPage
          )"
          :key="`m-${i}-${t.name}`"
          class="bg-surface-tint rounded-2xl p-4 relative"
        >
          <div class="absolute top-6 right-6 text-black/20">
            <NuxtImg
              src="/images/icons/quote.png"
              alt="Quote icon"
              class="size-8"
              width="32"
              height="32"
            />
          </div>

          <div class="flex flex-col justify-between h-full">
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <div
                  class="shrink-0 size-[52px] rounded-full overflow-hidden ring-1 ring-black/10"
                >
                  <NuxtImg
                    v-if="t.avatar"
                    :src="t.avatar"
                    :alt="t.name"
                    class="w-full h-full object-cover"
                    width="100"
                    height="100"
                  />
                  <div
                    v-else
                    class="w-full h-full grid place-items-center bg-gray-200 text-gray-600 text-sm"
                  >
                    {{ initials(t.name) }}
                  </div>
                </div>
                <div>
                  <div class="font-semibold text-m-bold">{{ t.name }}</div>
                  <div class="text-xs text-s-regular text-on-surface-variant">
                    {{ t.role }}
                  </div>
                </div>
              </div>

              <p class="mt-3 text-m-regular text-gray-700 leading-relaxed">
                {{ t.text }}
              </p>
            </div>

            <div class="mt-3 flex items-center gap-1 text-amber-500">
              <svg
                v-for="n in 5"
                :key="n"
                viewBox="0 0 24 24"
                class="size-4"
                :fill="n <= t.rating ? 'currentColor' : 'none'"
                :stroke="n <= t.rating ? 'currentColor' : '#e5e7eb'"
              >
                <path
                  d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                />
              </svg>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div
      ref="viewport"
      class="overflow-hidden hidden sm:block"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointerleave="onPointerLeave"
      @pointercancel="onPointerLeave"
    >
      <div
        ref="track"
        class="flex transition-transform duration-500 will-change-transform"
        :style="{ transform: `translateX(-${translateX}px)`, gap: gap + 'px' }"
      >
        <article
          v-for="(t, i) in items"
          :key="`d-${i}-${t.name}`"
          class="shrink-0 bg-surface-tint rounded-2xl p-5 lg:p-6 relative"
          :style="{ width: cardWidth + 'px' }"
        >
          <div class="absolute top-6 right-6 text-black/20">
            <NuxtImg
              src="/images/icons/quote.png"
              alt="Quote icon"
              class="size-9 lg:size-10"
              width="40"
              height="40"
            />
          </div>

          <div class="flex flex-col justify-between h-full">
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div
                  class="shrink-0 size-[60px] rounded-full overflow-hidden ring-1 ring-black/10"
                >
                  <NuxtImg
                    v-if="t.avatar"
                    :src="t.avatar"
                    :alt="t.name"
                    class="w-full h-full object-cover"
                    width="100"
                    height="100"
                  />
                  <div
                    v-else
                    class="w-full h-full grid place-items-center bg-gray-200 text-gray-600 text-sm"
                  >
                    {{ initials(t.name) }}
                  </div>
                </div>
                <div>
                  <div class="font-semibold text-m-bold">{{ t.name }}</div>
                  <div class="text-xs text-s-regular text-on-surface-variant">
                    {{ t.role }}
                  </div>
                </div>
              </div>

              <p class="mt-4 text-m-regular text-gray-700 leading-relaxed">
                {{ t.text }}
              </p>
            </div>

            <div class="mt-4 flex items-center gap-1 text-amber-500">
              <svg
                v-for="n in 5"
                :key="n"
                viewBox="0 0 24 24"
                class="size-4"
                :fill="n <= t.rating ? 'currentColor' : 'none'"
                :stroke="n <= t.rating ? 'currentColor' : '#e5e7eb'"
              >
                <path
                  d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                />
              </svg>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const items = ref([
  {
    name: "Daniel Carter",
    role: "Solo Traveler",
    text: "Planning a family trip used to be stressful. YourPacker made it fun and effortless, everyone got something they loved, and I didn’t have to juggle 10 different websites.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Emma Wilson",
    role: "Travel Blogger",
    text: "I used to spend hours comparing hotels and activities. Now, I just tell YourPacker where I’m going, and it does the work for me. It’s like having a personal travel assistant 24/7.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Isabella Torres",
    role: "Adventure Photographer",
    text: "I’ve tested a few trip planners before, but YourPacker stands out with its clean design, instant AI suggestions, and flexibility. Highly recommended for frequent travelers.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Ravi Sharma",
    role: "Backpacker",
    text: "Planning a family trip used to be stressful. YourPacker made it fun and effortless, everyone got something they loved, and I didn’t have to juggle 10 different websites.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Aiko Tanaka",
    role: "Hobby Traveler",
    text: "I used to spend hours comparing hotels and activities. Now, I just tell YourPacker where I’m going, and it does the work for me. It’s like having a personal travel assistant 24/7.",
    rating: 5,
    avatar: "",
  },
]);

const viewport = ref(null);
const index = ref(0);
const pages = ref(1);
const cardWidth = ref(320);
const translateX = ref(0);

const gap = ref(20);
const isMobile = ref(false);
const mobilePerPage = 3;

function initials(name) {
  return name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");
}

function perView() {
  const w = window.innerWidth;
  if (w >= 1024) return 3;
  if (w >= 640) return 2;
  return 1;
}

function recalc() {
  const w = window.innerWidth;
  isMobile.value = w < 640;

  if (isMobile.value) {
    gap.value = 14;
    pages.value = Math.max(1, Math.ceil(items.value.length / mobilePerPage));
    index.value = Math.min(index.value, pages.value - 1);
    translateX.value = 0;
  } else {
    if (!viewport.value) return;
    const pv = perView();
    const vw = viewport.value.clientWidth;

    if (vw >= 1024) gap.value = 20;
    else if (vw >= 640) gap.value = 16;

    cardWidth.value = Math.floor((vw - gap.value * (pv - 1)) / pv);
    pages.value = Math.max(1, items.value.length - pv + 1);
    index.value = Math.min(index.value, pages.value - 1);
    translateX.value = index.value * (cardWidth.value + gap.value);
  }
}

function goTo(i) {
  index.value = Math.max(0, Math.min(i, pages.value - 1));
  if (!isMobile.value) {
    translateX.value = index.value * (cardWidth.value + gap.value);
  }
}
function next() {
  goTo(index.value + 1);
}
function prev() {
  goTo(index.value - 1);
}

let startX = 0;
function onPointerDown(e) {
  if (isMobile.value) return;
  startX = e.clientX;
}
function onPointerUp(e) {
  if (isMobile.value) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 50) {
    if (dx < 0) next();
    else prev();
  }
  startX = 0;
}
function onPointerLeave() {
  startX = 0;
}

function onKey(e) {
  if (e.key === "ArrowRight") next();
  else if (e.key === "ArrowLeft") prev();
}

onMounted(() => {
  recalc();
  window.addEventListener("resize", recalc);
  window.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => {
  window.removeEventListener("resize", recalc);
  window.removeEventListener("keydown", onKey);
});
</script>
