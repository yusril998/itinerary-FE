<template>
  <div class="text-on-surface">
    <div class="text-base md:text-xl font-semibold mb-4 md:mb-5">Reviews</div>

    <div class="flex gap-4 items-center">
      <div class="flex-none text-[52px] font-semibold">{{ rating }}</div>
      <div class="flex-grow">
        <div class="font-semibold">{{ ratingLabel }}</div>
        <div class="flex mt-1 gap-2 items-center">
          <UiIcon :icon="StarIcon" size="20" class="text-yellow-500 fill-current" />
          <div class="text-on-surface">{{ reviewCount }} reviews</div>
        </div>
      </div>
    </div>
    
    <div v-if="mainReview" class="text-on-surface mt-3">
      {{ mainReview }}
    </div>
    
    <UiButton
      v-if="googleMapsUrl"
      button-type="white"
      text="Read more on Google Maps"
      custom-class="mt-5"
      @click="openGoogleMaps"
    />

    <hr v-if="reviews.length > 0" class="border-gray-200 mt-5" />

    <div v-if="reviews.length > 0" class="mt-4 space-y-6">
      <div v-for="(review, index) in reviews" :key="index">
        <div class="flex gap-4 items-center">
          <div class="flex-none">
            <img 
              :src="review.profile_photo_url || '/images/icons/avatar.png'" 
              alt="Author" 
              class="w-12 h-12 rounded-full object-cover"
              onerror="this.src='/images/icons/avatar.png'"
            />
          </div>
          <div class="flex-grow">
            <div class="font-semibold">{{ review.author_name }}</div>
            <div class="flex mt-1 gap-2 items-center text-sm">
              <div class="flex items-center text-yellow-500">
                <span class="font-medium mr-1">{{ review.rating }}</span>
                <UiIcon :icon="StarIcon" size="14" class="fill-current" />
              </div>
              <span class="text-gray-300">•</span>
              <div class="text-on-surface-variant">{{ review.relative_time }}</div>
            </div>
          </div>
        </div>
        <div class="mt-3 text-sm leading-relaxed text-gray-700">
          {{ review.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { StarIcon } from "@hugeicons/core-free-icons";

const props = defineProps({
  mainReview: {
    type: String,
    default: ""
  },
  rating: {
    type: [String, Number],
    default: 0
  },
  reviewCount: {
    type: [String, Number],
    default: 0
  },
  googleMapsUrl: {
    type: String,
    default: ""
  },
  reviews: {
    type: Array,
    default: () => []
  }
});

const ratingLabel = computed(() => {
  const r = Number(props.rating);
  if (r >= 4.5) return "Excellent";
  if (r >= 4.0) return "Very Good";
  if (r >= 3.5) return "Good";
  if (r >= 3.0) return "Fair";
  return "Review";
});

const openGoogleMaps = () => {
  if (props.googleMapsUrl) {
    window.open(props.googleMapsUrl, "_blank");
  }
};
</script>
