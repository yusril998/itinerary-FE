<template>
  <section class="py-[100px] px-5 w-full">
    <!-- Header -->
    <div class="flex flex-col gap-3 items-center justify-center mb-[60px]">
      <h1 class="font-bold text-[48px] max-w-[779px] text-center">
        Frequently Asked Questions
      </h1>
      <p class="text-m-regular text-on-surface-variant">
        Everything you need to know about the itinerary product and features.
      </p>
    </div>

    <!-- Content -->
    <div class="flex flex-col lg:flex-row gap-[60px] items-stretch">
      <!-- IMG wrapper: ikut tinggi konten sebelah kanan -->
      <div class="w-full lg:w-[400px] rounded-3xl overflow-hidden self-stretch">
        <img
          src="/images/home/hero-image.webp"
          class="w-full h-full object-cover"
          alt="FAQ Illustration"
        />
      </div>

      <!-- Accordion -->
      <div class="flex-1 self-center">
        <div
          v-for="(item, i) in faqs"
          :key="i"
          class="pb-8 border-b mb-8 border-outline"
        >
          <!-- Row: title + action -->
          <div class="flex items-center justify-between gap-4">
            <div class="heading-xs font-semibold text-on-surface">
              {{ item.q }}
            </div>

            <!-- Pakai UiButton jika ada -->
            <UiButton
              :button-type="openIndex === i ? 'black-outline' : 'black'"
              :text="openIndex === i ? 'View less' : 'View more'"
              icon-position="right"
              @click="toggle(i)"
            />

            <!-- Jika tidak punya UiButton, bisa pakai fallback:
            <button
              class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-sm hover:opacity-90"
              @click="toggle(i)"
            >
              {{ openIndex === i ? 'View less' : 'View more' }}
            </button>
            -->
          </div>

          <!-- Answer -->
          <transition name="acc">
            <div
              v-show="openIndex === i"
              class="mt-3 text-on-surface-variant text-m-regular overflow-hidden"
            >
              {{ item.a }}
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const faqs = ref([
  {
    q: "Is there a free trial available?",
    a: "Yes. You can try the product free for 14 days. No credit card required. Cancel anytime within the trial period.",
  },
  {
    q: "Can I change my plan later?",
    a: "Absolutely. You can upgrade or downgrade your plan at any time from your billing settings.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancel anytime. Your subscription will remain active until the end of the current billing cycle.",
  },
  {
    q: "How does billing work?",
    a: "We bill monthly or annually depending on your choice. Invoices are emailed and available in your account.",
  },
  {
    q: "How do I change my account email?",
    a: "Go to Account → Profile and update your primary email. We will send a confirmation link.",
  },
]);

const openIndex = ref(0); // default buka item pertama

function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}
</script>

<style scoped>
/* Transition sederhana untuk accordion */
.acc-enter-from,
.acc-leave-to {
  max-height: 0;
  opacity: 0;
}
.acc-enter-active,
.acc-leave-active {
  transition: max-height 220ms ease, opacity 180ms ease;
}
.acc-enter-to,
.acc-leave-from {
  max-height: 400px; /* cukup besar untuk konten pendek */
  opacity: 1;
}
</style>
