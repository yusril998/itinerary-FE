<template>
  <div class="mb-4" v-if="images">
    <!-- 6 images -->
    <div v-if="images.length === 6" class="flex flex-col gap-2 w-full">
      <div class="flex gap-2 h-[160px] w-full">
        <NuxtImg
          :src="images[0]"
          class="w-[23%] md:w-[24%] object-cover rounded-tl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[1]"
          class="w-[50%] object-cover"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[2]"
          class="w-[23%] md:w-[24%] object-cover rounded-tr-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
      <div class="flex gap-2 h-[160px]">
        <NuxtImg
          :src="images[3]"
          class="w-[43%] md:w-[44%] object-cover rounded-bl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[4]"
          class="w-[30%] object-cover"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[5]"
          class="w-[23%] md:w-[24%] object-cover rounded-br-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
    </div>

    <!-- 5 images -->
    <div v-else-if="images.length === 5" class="flex flex-col gap-2">
      <div class="flex gap-1 h-[160px]">
        <NuxtImg
          :src="images[0]"
          class="w-[25%] object-cover rounded-tl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[1]"
          class="w-[50%] object-cover"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[2]"
          class="w-[25%] object-cover rounded-tr-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
      <div class="flex gap-1 h-[160px]">
        <NuxtImg
          :src="images[3]"
          class="w-[50%] object-cover rounded-bl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[4]"
          class="w-[51%] object-cover rounded-br-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
    </div>

    <!-- 4 images -->
    <div v-else-if="images.length === 4" class="flex flex-col gap-2">
      <div class="flex gap-2 h-[160px]">
        <NuxtImg
          :src="images[0]"
          class="w-[60%] object-cover rounded-tl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[1]"
          class="w-[40%] object-cover rounded-tr-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
      <div class="flex gap-2 h-[160px]">
        <NuxtImg
          :src="images[2]"
          class="w-[30%] object-cover rounded-bl-[24px]"
          alt="Image"
          loading="lazy"
        />
        <NuxtImg
          :src="images[3]"
          class="w-[70%] object-cover rounded-br-[24px]"
          alt="Image"
          loading="lazy"
        />
      </div>
    </div>

    <!-- 3 images -->
    <div v-else-if="images.length === 3" class="flex gap-2 h-[160px]">
      <NuxtImg
        :src="images[0]"
        class="w-[35%] object-cover rounded-l-[24px]"
        alt="Image"
        loading="lazy"
      />
      <NuxtImg
        :src="images[1]"
        class="w-[40%] object-cover"
        alt="Image"
        loading="lazy"
      />
      <NuxtImg
        :src="images[2]"
        class="w-[25%] object-cover rounded-r-[24px]"
        alt="Image"
        loading="lazy"
      />
    </div>

    <!-- 2 images -->
    <div v-else-if="images.length === 2" class="flex gap-2 h-[200px]">
      <NuxtImg
        :src="images[0]"
        class="w-[55%] object-cover rounded-l-[24px]"
        alt="Image"
        loading="lazy"
      />
      <NuxtImg
        :src="images[1]"
        class="w-[45%] object-cover rounded-r-[24px]"
        alt="Image"
        loading="lazy"
      />
    </div>

    <!-- 1 image -->
    <div v-else-if="images.length === 1" class="flex justify-start h-[200px]">
      <NuxtImg
        :src="images[0]"
        class="w-[300px] object-cover rounded-[24px]"
        alt="Image"
        loading="lazy"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  images: {
    type: Array,
    default: () => [],
  },
});
</script>
