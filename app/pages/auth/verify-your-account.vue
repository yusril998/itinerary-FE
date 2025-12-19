<template>
  <section class="min-h-screen flex items-center flex-col justify-center">
    <div
      class="max-w-[511px] md:mx-0 mx-6 flex items-center justify-center flex-col"
    >
      <ClientOnly>
        <PageAuthVerifyForm />
      </ClientOnly>

      <div class="cursor-pointer flex items-center justify-center gap-2">
        <span class="text-s font-semibold">
          {{ formattedTime }}
        </span>
      </div>

      <p class="text-s font-montserrat text-on-surface-variant mb-7">
        Didn’t get the code?
        <button
          :disabled="formattedTime !== '0:00'"
          class="font-semibold text-primary disabled:text-neutral-600 cursor-pointer disabled:cursor-text"
          @click="handleResend"
        >
          Resend code
        </button>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useUserStore } from "../../stores/user";

definePageMeta({ layout: "blank" });
useHead({ title: "YourPacker | Verify Your Account" });

const timeLeft = ref(90);
const { $api } = useNuxtApp();
const userStore = useUserStore();

let timerInterval = null;

const formattedTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60);
  const seconds = timeLeft.value % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
});

onMounted(() => {
  timerInterval = setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--;
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timerInterval);
});

const handleResend = async () => {
  const res = await $api.post("/auth/resend-otp", {
    email: localStorage.getItem("verify_email"),
  });

  if (timeLeft.value === 0) {
    timeLeft.value = 90;

    timerInterval = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        clearInterval(timerInterval);
      }
    }, 1000);
  }
};
</script>
