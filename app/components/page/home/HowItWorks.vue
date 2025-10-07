<template>
  <!-- SECTION 1 -->
  <section class="px-5 py-[60px] sm:py-20 lg:px-20 lg:py-[100px] w-full">
    <div class="mx-auto max-w-screen-xl">
      <h2
        class="font-semibold text-center mb-10 sm:mb-14 lg:mb-[100px] text-[clamp(32px,6vw,48px)]"
      >
        How it Works
      </h2>

      <div
        class="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-[80px]"
      >
        <!-- Image -->
        <div class="order-1">
          <img
            src="/images/home/hero-image-2.webp"
            alt="Illustration of AI-assisted travel planning"
            class="w-full max-w-[580px] h-auto mx-auto lg:mx-0"
            loading="lazy"
            decoding="async"
          />
          <!-- Jika pakai Nuxt Image:
          <NuxtImg src="/images/home/hero-image-2.webp" alt="..." width="580" height="auto" sizes="(max-width:1024px) 100vw, 580px" class="w-full max-w-[580px] h-auto mx-auto lg:mx-0" />
          -->
        </div>

        <!-- Text -->
        <div class="order-2 flex flex-col gap-6">
          <h3
            class="font-semibold text-[clamp(28px,4.5vw,48px)] leading-tight max-w-[680px]"
          >
            Boost Your Efficiency 10x in Creating the Perfect Travel Plan
          </h3>

          <div class="grid grid-cols-1 gap-3 md:gap-5">
            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/heart.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s lg:text-m font-montserrat">
                Forge connections that bring out the personal touch in every
                traveler’s experience.
              </p>
            </div>

            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/chat.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s lg:text-m font-montserrat">
                Reach more potential clients at once, while AI takes care of the
                initial consultation for you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 2 (dibalik urutan di desktop) -->
  <section class="px-5 py-[60px] sm:py-20 lg:px-20 lg:py-[100px] w-full">
    <div class="mx-auto max-w-screen-xl">
      <div
        class="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-[80px]"
      >
        <!-- Text -->
        <div class="order-2 lg:order-1 flex flex-col gap-6">
          <h3
            class="font-semibold text-[clamp(24px,4.5vw,48px)] leading-tight max-w-[680px]"
          >
            Less Time Planning, More Time Exploring. Set Up Your Trip Quickly.
          </h3>

          <div class="grid grid-cols-1 gap-5">
            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/user.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s md:text-m font-normal">
                Create meaningful connections that truly reflect each traveler’s
                preferences.
              </p>
            </div>

            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/puzzle.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s md:text-m font-normal">
                Connect with more prospects at once, while AI manages the
                initial consultation for you.
              </p>
            </div>
          </div>
        </div>

        <!-- Image -->
        <div class="order-1 lg:order-2">
          <img
            src="/images/home/hero-image-3.webp"
            alt="Quick trip setup illustration"
            class="w-full max-w-[580px] h-auto mx-auto lg:mx-0"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 3 -->
  <section class="px-5 py-[60px] sm:py-20 lg:px-20 lg:py-[100px] w-full">
    <div class="mx-auto max-w-screen-xl">
      <div
        class="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-[80px]"
      >
        <!-- Image -->
        <div class="order-1">
          <img
            src="/images/home/hero-image-3.webp"
            alt="Interactive itinerary & maps"
            class="w-full max-w-[580px] h-auto mx-auto lg:mx-0"
            loading="lazy"
            decoding="async"
          />
        </div>

        <!-- Text -->
        <div class="order-2 flex flex-col gap-6">
          <h3
            class="font-semibold text-[clamp(24px,4.5vw,48px)] leading-tight max-w-[680px]"
          >
            Create Lasting Bonds. Turn Every Traveler into a Lifelong Client.
          </h3>

          <div class="grid grid-cols-1 gap-5">
            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/list.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s md:text-m font-normal">
                Impress at first glance: deliver stunning interactive
                itineraries that unfold adventure as envisioned.
              </p>
            </div>

            <!-- Item -->
            <div class="flex items-start md:items-center gap-4 max-w-[560px]">
              <div
                class="size-10 md:size-[48px] rounded-full bg-primary flex items-center justify-center shrink-0"
              >
                <img
                  src="/images/icons/cursor.webp"
                  class="w-6 h-6"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p class="text-s md:text-m font-normal">
                Bring journeys to life. Through interactive maps and schedules,
                clients can explore any location and access relevant information
                easily.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Tidak perlu icon Hugeicons di sini karena pakai <img> untuk bulatan.
// Jika butuh, tinggal import seperti biasa:
// import { FavouriteIcon } from "@hugeicons/core-free-icons";
</script>

<style scoped>
/* Optional: kalau text-s md:text-m font-normal belum ada, bisa fallback:
.text-s md:text-m font-normal { font-size: 1rem; line-height: 1.6; }
*/
</style>
