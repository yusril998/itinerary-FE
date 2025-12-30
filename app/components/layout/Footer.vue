<template>
  <footer class="pt-[60px] lg:pt-20 px-6 lg:px-20">
    <div
      class="flex md:flex-row flex-col items-start justify-between pb-12 md:pb-20 border-b border-outline"
    >
      <div class="lg:max-w-[330px] flex-1 h-full">
        <NuxtImg
          src="/images/icons/logo.webp"
          class="w-[125px] md:w-[203px] h-auto mb-5"
          alt="YourPacker Logo"
          width="203"
          height="45"
          loading="lazy"
        />
        <h1
          class="text-m font-normal text-on-surface-variant font-montserrat mb-10"
        >
          YourPacker gives you the itinerary you need to plan every trip with
          ease.
        </h1>
        <p class="text-m font-bold mb-3">Subscribe to join our newsletter.</p>

        <div class="w-full mb-5">
          <UiInput
            placeholder="Enter your email"
            leftIcon="hugeicons:mail-01"
          />
        </div>
        <div class="flex items-center justify-between">
          <UiButton
            :button-type="'black'"
            text="Subscribe"
            @click="showComingSoon = true"
          />
          <div class="flex items-center gap-4">
            <Icon
              name="logos:facebook"
              class="text-[24px] cursor-pointer"
              @click="showComingSoon = true"
            />
            <Icon
              name="skill-icons:instagram"
              class="text-[24px] cursor-pointer"
              @click="showComingSoon = true"
            />
            <Icon
              name="streamline-flex:tiktok-solid"
              class="text-[24px] cursor-pointer"
              @click="showComingSoon = true"
            />
          </div>
        </div>
      </div>
      <div
        class="grid grid-cols-2 lg:flex w-full lg:w-auto lg:items-start gap-7 lg:mt-0 mt-10 lg:gap-[50px] xl:gap-[100px]"
      >
        <div class="space-y-4">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Company
          </h1>
          <div class="space-y-3 cursor-pointer" @click="showComingSoon = true">
            <p class="text-s lg:text-m text-on-surface-variant">Home</p>
            <p class="text-s lg:text-m text-on-surface-variant">About Us</p>
            <p class="text-s lg:text-m text-on-surface-variant">Features</p>
            <p class="text-s lg:text-m text-on-surface-variant">FAQ’s</p>
          </div>
        </div>
        <div class="space-y-4 hidden md:inline cursor-pointer">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Contact Us
          </h1>
          <div class="space-y-3" @click="showComingSoon = true">
            <p class="text-s lg:text-m text-on-surface-variant">Email</p>
            <p class="text-s lg:text-m text-on-surface-variant">Phone</p>
            <p class="text-s lg:text-m text-on-surface-variant">Whatsapp</p>
          </div>
        </div>
        <div class="space-y-4 inline md:hidden">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Top Countries
          </h1>
          <div class="space-y-3" @click="showComingSoon = true">
            <p class="text-s lg:text-m text-on-surface-variant">Spain</p>
            <p class="text-s lg:text-m text-on-surface-variant">Italy</p>
            <p class="text-s lg:text-m text-on-surface-variant">Japan</p>
            <p class="text-s lg:text-m text-on-surface-variant">Indonesia</p>
            <p class="text-s lg:text-m text-on-surface-variant">
              All Countries
            </p>
          </div>
        </div>
        <div class="space-y-4 hidden md:inline">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Top Countries
          </h1>
          <div class="space-y-3 cursor-pointer" @click="showComingSoon = true">
            <p class="text-s lg:text-m text-on-surface-variant">Spain</p>
            <p class="text-s lg:text-m text-on-surface-variant">Italy</p>
            <p class="text-s lg:text-m text-on-surface-variant">Japan</p>
            <p class="text-s lg:text-m text-on-surface-variant">Indonesia</p>
            <p class="text-s lg:text-m text-on-surface-variant">
              All Countries
            </p>
          </div>
        </div>
        <div class="space-y-4 inline md:hidden">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Contact Us
          </h1>
          <div class="space-y-3">
            <p class="text-s lg:text-m text-on-surface-variant">Email</p>
            <p class="text-s lg:text-m text-on-surface-variant">Phone</p>
            <p class="text-s lg:text-m text-on-surface-variant">Whatsapp</p>
          </div>
        </div>
        <div class="space-y-4">
          <h1 class="text-m lg:text-heading-xs font-semibold font-montserrat">
            Download the App
          </h1>
          <div class="flex lg:items-center justify-center flex-col gap-3">
            <NuxtImg
              src="/images/icons/appstore.png"
              class="w-[148px] cursor-pointer"
              alt="Download on the App Store"
              width="148"
              height="44"
              loading="lazy"
              @click="showComingSoon = true"
            />

            <NuxtImg
              src="/images/icons/google.png"
              class="w-[148px] cursor-pointer"
              alt="Get it on Google Play"
              width="148"
              height="44"
              loading="lazy"
              @click="showComingSoon = true"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      class="py-6 md:py-8 md:flex justify-between text-on-surface-variant text-sm md:text-base text-center"
    >
      <div class="mb-5 md:mb-0">
        Copyright © 2025 YourPacker. All right reserved
      </div>
      <div class="flex gap-10 justify-center md:justify-end">
        <div @click="showPrivacyPolicy = true" class="cursor-pointer">
          Privacy Policy
        </div>
        <div @click="showTermsOfService = true" class="cursor-pointer">
          Term & Conditions
        </div>
      </div>
    </div>

    <PagePrivacyPolicy v-model="showPrivacyPolicy" />
    <PageTermsOfService v-model="showTermsOfService" />
    <PageComingSoon v-model="showComingSoon" />
  </footer>
</template>

<script setup>
import { ref } from "vue";

const showPrivacyPolicy = ref(false);
const showTermsOfService = ref(false);
const showComingSoon = ref(false);
</script>

<style lang="scss" scoped></style>
