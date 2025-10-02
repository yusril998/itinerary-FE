<template>
  <div class="flex flex-col justify-center">
    <div class="mb-[60px]">
      <h1 class="font-semibold text-[28px] mb-4">Register✨</h1>
      <p
        class="text-on-surface text-m-regular Lorem ipsum dolor sit amet consectetur."
      >
        Lorem ipsum dolor sit amet consectetur.
      </p>
    </div>
    <div class="max-w-[400px] w-full">
      <div class="grid grid-cols-2 gap-4 mb-6">
        <UiInput placeholder="First Name" label="First name" />
        <UiInput placeholder="Last Name" label="Last name" />
      </div>
      <div class="mb-6">
        <UiInput placeholder="Enter your email" label="Email" />
      </div>
      <div class="mb-6">
        <UiInput
          placeholder="At least 8 character"
          type="password"
          label="Password"
        />
      </div>

      <div class="grid grid-cols-1 gap-8">
        <UiButton buttonType="disable" text="Create an account" />
        <div class="relative text-center my-1">
          <span
            class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gray-200"
          ></span>
          <span class="relative bg-white px-3 text-xs text-gray-500">Or</span>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <button
            @click="register"
            class="w-[182px] h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center"
          >
            <img src="/images/icons/google.webp" alt="" class="size-5" />
            Google
          </button>
          <button
            class="w-[182px] h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center"
          >
            <img src="/images/icons/facebook.webp" alt="" class="size-5" />
            Facebook
          </button>
        </div>
        <div class="flex items-center gap-2 justify-center">
          <span class="text-s-regular text-on-surface-variant"
            >Don’t have an account?</span
          >
          <span class="text-primary text-s-bold">Register</span>
        </div>
        <div class="text-center text-s-regular text-on-surface-variant">
          By continuing, you agree to YourPacker <b>Terms of Service</b> and
          <b>Privacy Policy</b>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuth } from "../../../composables/useAuth";

const { register } = useAuth();
</script>

<style lang="scss" scoped></style>
