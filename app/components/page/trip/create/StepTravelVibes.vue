<template>
  <div>
    <div class="text-lg md:text-xl font-semibold mb-1">
      Whats your travel vibe?
    </div>
    <div class="text-on-surface-variant mb-5 text-xs md:text-base">
      Feel free to choose one or more, or skip if none fit you.
    </div>

    <div class="flex gap-3 flex-wrap">
      <span
        v-for="(vibe, i) in vibeOptions"
        :key="i"
        @click="toggle(vibe)"
        class="p-[5px] md:p-[6px] rounded-full border flex gap-2 items-center pr-4 cursor-pointer transition-colors duration-200 text-xs md:text-base"
        :class="[
          modelValue.includes(vibe)
            ? 'border-orange-500 bg-orange-50 text-orange-700'
            : 'border-gray-300 text-on-surface',
        ]"
      >
        <div
          class="w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center"
          :class="[
            modelValue.includes(vibe)
              ? 'bg-orange-500 text-white'
              : 'bg-outline text-on-surface-variant',
          ]"
        >
          <!-- Icon mapping -->
          <UiIcon :icon="iconMap[vibe]" v-if="iconMap[vibe]" class="scale-80" />
        </div>

        {{ vibe }}
      </span>
    </div>
  </div>
</template>

<script setup>
import {
  BrushIcon,
  TorriGateIcon,
  Dish02Icon,
  BorobudurIcon,
  Store03Icon,
  MusicNote03Icon,
  BeachIcon,
  NaturalFoodIcon,
  UserLove01Icon,
  MagicWand01Icon,
} from "@hugeicons/core-free-icons";

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  vibeOptions: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["update:modelValue"]);

const iconMap = {
  "Artistic inspiration": BrushIcon,
  "Cultural exploration": TorriGateIcon,
  "Culinary delights": Dish02Icon,
  "Historical journey": BorobudurIcon,
  "Local markets": Store03Icon,
  "Music & dance": MusicNote03Icon,
  "Scenic views": BeachIcon,
  "Nature adventure": NaturalFoodIcon,
  "Spiritual retreat": UserLove01Icon,
  "Traditional crafts": MagicWand01Icon,
};

const toggle = (vibe) => {
  const updated = [...props.modelValue];
  const index = updated.indexOf(vibe);

  if (index === -1) {
    updated.push(vibe);
  } else {
    updated.splice(index, 1);
  }

  emit("update:modelValue", updated);
};
</script>
