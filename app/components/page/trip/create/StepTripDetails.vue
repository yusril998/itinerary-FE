<template>
  <div class="space-y-2 md:space-y-5">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-5">
      <UiDropdown
        v-model="localSingle"
        :options="travelerList"
        :searchable="false"
        label="How many traveler"
        placeholder="Choose how many traveler"
        :error="errors.who"
      />

      <UiDropdown
        v-model="localDestinationInADay"
        :options="destinationDayList"
        :searchable="false"
        label="Destinations in one day"
        placeholder="Choose destinations in one day"
        :error="errors.destinationInADay"
      />

      <UiDropdown
        v-model="localEatInADay"
        :options="eatDaylist"
        :searchable="false"
        label="Eat in one day"
        placeholder="Choose eat in one day"
        :error="errors.eatInADay"
      />

      <UiInput
        v-model="localBudget"
        label="Budget"
        :prefix="'Rp'"
        type="number"
        inputmode="numeric"
        placeholder="0"
        :error="errors.budget"
        class="mt-[5px]"
      />
    </div>

    <div
      class="grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-start gap-3 md:gap-4"
    >
      <UiInputDate
        v-model="localStartDate"
        label="Start date"
        class="w-full"
        :error="errors.startDate"
      />

      <div class="hidden md:flex items-center justify-center self-center mt-1">
        <UiIcon
          :icon="ArrowRight02Icon"
          size="24"
          class="text-on-surface-variant"
        />
      </div>

      <UiInputDate
        v-model="localEndDate"
        label="End date"
        class="w-full"
        :minDate="localStartDate ? new Date(localStartDate) : null"
        :error="errors.endDate"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

const props = defineProps({
  single: [String, Number, Object, null],
  budget: [String, Number],
  eatInADay: [String, Number],
  destinationInADay: [String, Number],
  startDate: String,
  endDate: String,
  travelerList: Array,
  destinationDayList: Array,
  eatDaylist: Array,

  errors: Object,
});

const emit = defineEmits([
  "update:single",
  "update:budget",
  "update:eatInADay",
  "update:destinationInADay",
  "update:startDate",
  "update:endDate",
]);

const localSingle = computed({
  get: () => props.single,
  set: (v) => emit("update:single", v),
});

const localBudget = computed({
  get: () => props.budget,
  set: (v) => emit("update:budget", v),
});

const localEatInADay = computed({
  get: () => props.eatInADay,
  set: (v) => emit("update:eatInADay", v),
});

const localDestinationInADay = computed({
  get: () => props.destinationInADay,
  set: (v) => emit("update:destinationInADay", v),
});

const localStartDate = computed({
  get: () => props.startDate,
  set: (v) => emit("update:startDate", v),
});

const localEndDate = computed({
  get: () => props.endDate,
  set: (v) => {
    if (!props.startDate) {
      emit("update:endDate", v);
      return;
    }

    if (new Date(v) < new Date(props.startDate)) {
      props.errors.endDate = "End date can't be earlier than start date";
    } else {
      emit("update:endDate", v);
      props.errors.endDate = "";
    }
  },
});
</script>
