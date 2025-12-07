<template>
  <section
    class="flex flex-col items-center justify-center"
    :class="[width && `md:w-[${width}]`, height && `md:h-[${height}]`]"
  >
    <ClientOnly>
      <img
        src="/images/trip/empty-state.webp"
        class="w-[188px] md:w-[202px] object-cover"
        alt="Empty State"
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
  width: {
    Type: String,
    default: "500px",
  },
  height: {
    Type: String,
    default: "500px",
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
