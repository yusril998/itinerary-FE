<template>
  <div class="flex flex-col justify-center">
    <div class="mb-5 md:mb-[60px]">
      <img
        src="/images/icons/logo.webp"
        class="w-[170px] md:hidden block mb-6"
        alt=""
      />
      <h1
        class="font-semibold text-[24px] md:text-[28px] font-sora mb-[3px] md:mb-4"
      >
        Login✨
      </h1>
      <p
        class="text-on-surface font-montserrat text-s-regular md:text-m-regular Lorem ipsum dolor sit amet consectetur."
      >
        Log in to unlock your ultimate smart trip planner experience
      </p>
      <UiToast
        v-if="errorMsg"
        :toastType="'danger'"
        class="mt-7"
        :text="errorMsg"
      />
    </div>
    <form class="max-w-[380px] w-full" @submit.prevent="login">
      <div class="mb-[14px] md:mb-6">
        <UiInput
          placeholder="Enter your email"
          v-model="email"
          label="Email"
          :error="errors.email"
        />
      </div>
      <div class="mb-[14px] md:mb-6">
        <UiInput
          v-model="password"
          placeholder="At least 8 character"
          type="password"
          label="Password"
          :error="errors.password"
        />
      </div>

      <div
        @click="$router.push('/auth/forgot-password')"
        class="text-s-bold text-primary hover:underline cursor-pointer text-end mb-6 md:mb-8"
      >
        Forgot Password?
      </div>
      <div class="grid grid-cols-1 gap-8">
        <UiButton @click="login" buttonType="primary" text="Login" />
        <div class="relative text-center my-1">
          <span
            class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gray-200"
          ></span>
          <span class="relative bg-white px-3 text-xs text-gray-500">Or</span>
        </div>
<<<<<<< Updated upstream
        <div class="grid grid-cols-2 gap-4">
          <button
=======
        <div class="grid grid-cols-1 gap-4">
          <div
>>>>>>> Stashed changes
            @click="firebaseAuth.loginWithGoogle()"
            class="w-full h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center cursor-pointer"
          >
            <img src="/images/icons/google.webp" alt="" class="size-5" />
            Google
<<<<<<< Updated upstream
          </button>
          <button
=======
          </div>
          <!-- <div
>>>>>>> Stashed changes
            class="max-w-[182px] h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center cursor-pointer"
          >
            <img src="/images/icons/facebook.webp" alt="" class="size-5" />
            Facebook
<<<<<<< Updated upstream
          </button>
=======
          </div> -->
>>>>>>> Stashed changes
        </div>
        <div class="flex items-center gap-2 justify-center">
          <span class="text-s-regular text-on-surface-variant"
            >Don’t have an account?</span
          >
          <span
            @click="switchForm"
            class="text-primary text-s-bold cursor-pointer"
            >Register</span
          >
        </div>
        <div class="text-center text-s-regular text-on-surface-variant">
          By continuing, you agree to YourPacker <b>Terms of Service</b> and
          <b>Privacy Policy</b>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useAuth } from "../../../composables/useAuth";
import { useFirebaseAuth } from "../../../composables/useFirebaseAuth";

const { email, password, login, errors, errorMsg } = useAuth();
const firebaseAuth = useFirebaseAuth();

const router = useRouter();

const switchForm = () => {
  router.replace({
    path: "/auth",
    query: {
      register: "true",
    },
  });
};
</script>

<style lang="scss" scoped></style>
