<template>
  <section
    class="flex flex-col items-center justify-center w-[500px] h-[500px]"
  >
    <ClientOnly>
      <LottieAnimation
        v-if="data"
        :animationData="data"
        :loop="true"
        :autoplay="true"
        style="width: 188px; height: 202px"
      />
    </ClientOnly>
    <h1 class="text-m-regular text-center text-on-surface mt-3">{{ text }}</h1>
    <div class="my-6">
      <slot />
    </div>
  </section>
</template>

<script setup>
defineProps({
  text: {
    Type: String,
    default: "No travel plans yet. 🛫",
  },
});

const data = ref(null);
onMounted(async () => {
  // Ambil JSON dari /public
  const res = await fetch("/lottie/empty.json");
  data.value = await res.json(); // pastikan ini valid JSON
});
</script>

<style lang="scss" scoped></style>
