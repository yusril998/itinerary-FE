<template>
  <section class="py-[100px] px-5 w-full">
    <!-- Header -->
    <div class="flex flex-col gap-3 items-center justify-center mb-[60px]">
      <h1 class="font-bold text-[48px] max-w-[779px] text-center leading-tight">
        What Travelers Says About YourPacker
      </h1>
      <p
        class="text-m-regular text-on-surface-variant max-w-[492px] text-center"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore.
      </p>
    </div>

    <!-- Controls -->
    <div class="flex items-center justify-between mb-4">
      <!-- dots -->
      <div class="flex items-center gap-2">
        <button
          v-for="n in pages"
          :key="n"
          @click="goTo(n - 1)"
          class="h-1.5 rounded-full transition-all"
          :class="[
            'bg-black/20',
            index === n - 1 ? 'w-8 bg-black/70' : 'w-4 hover:bg-black/40',
          ]"
          aria-label="Go to slide"
        />
      </div>

      <!-- arrows -->
      <div class="flex items-center gap-2">
        <button
          class="size-8 rounded-full border border-black/10 grid place-items-center hover:bg-black/5 disabled:opacity-40"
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
          class="size-8 rounded-full border border-black/10 grid place-items-center hover:bg-black/5 disabled:opacity-40"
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

    <!-- Viewport -->
    <div
      ref="viewport"
      class="overflow-hidden"
      @pointerdown="onPointerDown"
      @pointerup="onPointerUp"
      @pointerleave="onPointerLeave"
      @pointercancel="onPointerLeave"
    >
      <!-- Track -->
      <div
        ref="track"
        class="flex transition-transform duration-500 will-change-transform"
        :style="{ transform: `translateX(-${translateX}px)`, gap: gap + 'px' }"
      >
        <!-- Cards -->
        <article
          v-for="(t, i) in items"
          :key="i"
          class="shrink-0 bg-surface-tint rounded-2xl p-6 relative"
          :style="{ width: cardWidth + 'px' }"
        >
          <!-- quote icon -->
          <div class="absolute top-4 right-4 text-black/20">
            <img src="/images/icons/quote.png" alt="" class="size-10" />
          </div>

          <div class="flex flex-col justify-between h-full">
            <div class="space-y-4">
              <div class="flex items-center gap-3">
                <div
                  class="shrink-0 size-[60px] rounded-full overflow-hidden ring-1 ring-black/10"
                >
                  <img
                    v-if="t.avatar"
                    :src="t.avatar"
                    :alt="t.name"
                    class="w-full h-full object-cover"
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

              <!-- body -->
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
          <!-- header -->

          <!-- stars -->
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

/* data contoh */
const items = ref([
  {
    name: "Daniel Carter",
    role: "Solo Traveler",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    rating: 5,
    avatar: "", // contoh: '/images/avatars/daniel.webp'
  },
  {
    name: "Emma Wilson",
    role: "Travel Blogger",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Isabella Torres",
    role: "Adventure Photographer",
    text: "Consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Ravi Sharma",
    role: "Backpacker",
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
    rating: 5,
    avatar: "",
  },
  {
    name: "Aiko Tanaka",
    role: "Hobby Traveler",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
    rating: 5,
    avatar: "",
  },
]);

/* state & util */
const viewport = ref(null);
const index = ref(0);
const pages = ref(1);
const cardWidth = ref(320);
const translateX = ref(0);
const gap = 20;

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
  if (!viewport.value) return;
  const pv = perView();
  const w = viewport.value.clientWidth;
  cardWidth.value = Math.floor((w - gap * (pv - 1)) / pv);
  pages.value = Math.max(1, items.value.length - pv + 1);
  index.value = Math.min(index.value, pages.value - 1);
  translateX.value = index.value * (cardWidth.value + gap);
}
function goTo(i) {
  index.value = Math.max(0, Math.min(i, pages.value - 1));
  translateX.value = index.value * (cardWidth.value + gap);
}
function next() {
  goTo(index.value + 1);
}
function prev() {
  goTo(index.value - 1);
}

/* drag/swipe */
let startX = 0;
function onPointerDown(e) {
  startX = e.clientX;
}
function onPointerUp(e) {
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

/* keyboard */
function onKey(e) {
  if (e.key === "ArrowRight") next();
  else if (e.key === "ArrowLeft") prev();
}

/* lifecycle */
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

<style scoped>
/* optional: haluskan swipe saat drag (non-snap) — sudah pakai transition di inline class */
</style>
