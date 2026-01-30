<template>
  <div class="text-on-surface">
    <div class="text-base md:text-xl font-semibold mb-4 md:mb-5">Reviews</div>

    <div class="flex gap-4 items-center">
      <div class="flex-none text-[52px] font-semibold">{{ rating }}</div>
      <div class="flex-grow">
        <div class="font-semibold">Excelent</div>
        <div class="flex mt-1 gap-2 items-center">
          <UiIcon :icon="StarIcon" size="20" />
          <div class="text-on-surface">45k reviews</div>
        </div>
      </div>
    </div>
    <div class="text-on-surface mt-3">
      {{ mainReview }}
    </div>
    <UiButton
      button-type="white"
      text="Readmore"
      custom-class="mt-5"
      @click="openGoogleMaps"
    />

    <hr class="border-gray-200 mt-5" />

    <div class="mt-4 space-y-4">
      <div>
        <div class="flex gap-4 items-center">
          <div class="flex-none">
            <NuxtImg src="/images/icons/avatar.png" width="48" height="48" />
          </div>
          <div class="flex-grow">
            <div class="font-semibold">Fika</div>
            <div class="flex mt-1 gap-2 items-center">
              <div class="text-on-surface-variant">setahun lalu</div>
            </div>
          </div>
        </div>
        <div class="mt-3">
          Sejauh ini hotelnya bagus. Pelayanan di kasir juga menyenangkan, dan
          disini cenderung ga terlalu rame jadi nyaman.
        </div>
      </div>
      <div>
        <div class="flex gap-4 items-center">
          <div class="flex-none">
            <NuxtImg src="/images/icons/avatar.png" width="48" height="48" />
          </div>
          <div class="flex-grow">
            <div class="font-semibold">Andi</div>
            <div class="flex mt-1 gap-2 items-center">
              <div class="text-on-surface-variant">3 tahun lalu</div>
            </div>
          </div>
        </div>
        <div class="mt-3">
          Sejauh ini hotelnya bagus. Pelayanan di kasir juga menyenangkan, dan
          disini cenderung ga terlalu rame jadi nyaman.
        </div>
      </div>
      <UiButton button-type="white" text="Readmore" @click="openGoogleMaps" />
    </div>
  </div>
</template>

<script setup>
import { StarIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  mainReview: String,
  rating: String,
  googleMapsUrl: String,
});

const openGoogleMaps = () => {
  if (props.googleMapsUrl) {
    window.open(props.googleMapsUrl, "_blank");
  }
};
</script>
