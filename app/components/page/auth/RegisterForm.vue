<script setup>
import { useAuth } from "~/composables/useAuth";
import { useFirebaseAuth } from "../../../composables/useFirebaseAuth";
import { useUser } from "../../../composables/useUser";

const auth = useAuth();
const {
  firstname,
  lastname,
  email,
  password,
  loading,
  register,
  errors,
  confirmPassword,
  errorMsg,
} = useAuth();

const firebaseAuth = useFirebaseAuth();

const router = useRouter();

const log = () => {
  try {
    firebaseAuth.loginWithGoogle();
  } catch (error) {
    console.log(error);
  }
};

const switchForm = () => {
  router.replace({
    path: "/auth",
  });
};
</script>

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
        Register✨
      </h1>
      <p class="text-on-surface text-s-regular md:text-m-regular">
        Sign up to start planning smarter trips with ease
      </p>
      <UiToast
        v-if="errorMsg"
        :toastType="'danger'"
        class="mt-7"
        :text="errorMsg"
      />
    </div>

    <form class="max-w-[380px] w-full" @submit.prevent="login">
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-[14px] md:gap-4 mb-[14px] md:mb-6"
      >
        <UiInput
          placeholder="First Name"
          v-model="firstname"
          label="First name"
          :error="errors.firstname"
        />
        <UiInput
          placeholder="Last Name"
          v-model="lastname"
          label="Last name"
          :error="errors.lastname"
        />
      </div>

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
      <div class="mb-[14px] md:mb-6">
        <UiInput
          v-model="confirmPassword"
          placeholder="At least 8 character"
          type="password"
          label="Confirm Password"
          :error="errors.confirmPassword"
        />
      </div>

      <div class="grid grid-cols-1 gap-6 md:gap-8">
        <!-- PENTING: panggil onSubmit + disabled saat loading / invalid -->
        <UiButton
          buttonType="primary"
          text="Create an account"
          @click="register"
        />

        <div class="relative text-center my-1">
          <span
            class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gray-200"
          ></span>
          <span class="relative bg-white px-3 text-xs text-gray-500">Or</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <button
            @click="log"
            class="w-[182px] h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center cursor-pointer"
          >
            <img src="/images/icons/google.webp" alt="" class="size-5" />
            Google
          </button>
          <button
            @click="onFacebook"
            :disabled="auth.loading"
            class="w-[182px] h-[48px] border border-outline rounded-full text-s-bold flex gap-2 items-center justify-center cursor-pointer"
          >
            <img src="/images/icons/facebook.webp" alt="" class="size-5" />
            Facebook
          </button>
        </div>

        <div class="flex items-center gap-2 justify-center">
          <span class="text-s-regular text-on-surface-variant"
            >Already have an account?</span
          >
          <p
            @click="switchForm"
            class="text-primary text-s-bold cursor-pointer"
          >
            Login
          </p>
        </div>

        <div class="text-center text-s-regular text-on-surface-variant">
          By continuing, you agree to YourPacker <b>Terms of Service</b> and
          <b>Privacy Policy</b>
        </div>
      </div>
    </form>
  </div>
</template>
