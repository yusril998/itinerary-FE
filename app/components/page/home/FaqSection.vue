<template>
  <section class="px-5 py-[60px] sm:py-16 lg:py-[100px] w-full">
    <!-- Header -->
    <div
      class="flex flex-col gap-3 items-center text-center mb-10 sm:mb-14 lg:mb-[60px]"
    >
      <h1
        class="font-bold max-w-[779px] text-[28px] sm:text-[32px] lg:text-[48px] leading-tight"
      >
        Frequently Asked Questions
      </h1>
      <p class="text-s font-montserrat text-on-surface-variant">
        Everything you need to know about the itinerary product and features.
      </p>
    </div>

    <!-- Content -->
    <div
      class="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-[60px] items-stretch"
    >
      <!-- IMG wrapper: ikut tinggi konten di desktop, rasio stabil di mobile -->
      <div
        class="lg:w-[400px] rounded-2xl lg:rounded-3xl overflow-hidden self-stretch"
      >
        <div class="relative aspect-[4/3] lg:aspect-auto lg:h-full">
          <img
            src="/images/home/hero-image.webp"
            class="absolute inset-0 w-full h-full object-cover"
            alt="FAQ Illustration"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <!-- Accordion -->
      <div class="flex-1 w-full self-center">
        <div
          v-for="(item, i) in faqs"
          :key="i"
          class="pb-6 sm:pb-7 lg:pb-8 border-b mb-6 sm:mb-7 lg:mb-8 border-outline"
        >
          <!-- Row: title + action -->
          <div
            class="flex items-start sm:items-center justify-between gap-3 sm:gap-4"
          >
            <div
              class="text-m md:text-heading-xs font-semibold text-on-surface pr-2"
            >
              {{ item.q }}
            </div>

            <UiButton
              :button-type="openIndex === i ? 'black-outline' : 'black'"
              :text="openIndex === i ? 'View less' : 'View more'"
              icon-position="right"
              :aria-expanded="openIndex === i ? 'true' : 'false'"
              :aria-controls="`faq-panel-${i}`"
              @click="toggle(i)"
              customClass="shrink-0 hidden md:flex w-max"
            />
          </div>

          <!-- Answer -->
          <transition name="acc">
            <div
              v-show="openIndex === i"
              :id="`faq-panel-${i}`"
              role="region"
              class="mt-2.5 sm:mt-3 text-on-surface-variant text-s md:text-m overflow-hidden"
            >
              {{ item.a }}
            </div>
          </transition>
          <UiButton
            :button-type="openIndex === i ? 'black-outline' : 'black'"
            :text="openIndex === i ? 'View less' : 'View more'"
            icon-position="right"
            :aria-expanded="openIndex === i ? 'true' : 'false'"
            :aria-controls="`faq-panel-${i}`"
            @click="toggle(i)"
            customClass="shrink-0 block md:hidden mt-3"
          />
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
    a: "Billing is handled securely on a monthly or annual basis, depending on your chosen plan. You’ll receive a detailed invoice after each payment for your records.",
  },
  {
    q: "How do I change my account email?",
    a: "Just head to your account settings, select Profile, and update your email address. You’ll receive a confirmation link to verify your new email for security purposes.",
  },
]);

const openIndex = ref(0);
function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}
</script>

<style scoped>
/* Transisi tetap sama; ini hanya contoh basic */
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
  max-height: 400px;
  opacity: 1;
}
</style>
