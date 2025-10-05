<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  showModal: { type: Boolean, default: false },
  text: { type: String, default: "Tunggu dulu ya.." },
});

const data = ref(null);
onMounted(async () => {
  const res = await fetch("/lottie/loading.json");
  data.value = await res.json();
});

function handleSubmit() {
  emit("submit");
}
</script>

<template>
  <UiModal
    :is-header="false"
    :is-footer="false"
    :close-on-outside-click="false"
    :width-class="'w-[348px]'"
    @confirm="handleSubmit"
  >
    <div class="p-8 pb-[30px] flex flex-col items-center justify-center">
      <ClientOnly>
        <LottieAnimation
          v-if="data"
          :animationData="data"
          :loop="true"
          :autoplay="true"
          style="width: 188px; height: 202px"
        />
      </ClientOnly>

      <div class="mt-4 text-center">
        <h1 class="heading-m text-on-surface">{{ props.text }}</h1>
      </div>
    </div>
  </UiModal>
</template>
