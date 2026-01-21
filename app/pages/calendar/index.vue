<script setup>
import { ref, onMounted } from "vue";

definePageMeta({
  layout: "dashboard",
  requiresAuth: true,
  headerTitle: "Calendar",
});

useHead({
  title: "YourPacker | Calendar",
});

const tabActive = ref(0);
const tabList = [{ label: "Weekly" }, { label: "Monthly" }];
</script>

<template>
  <section>
    <UiTabs :tabs="tabList" v-model="tabActive" :isMobileFull="true" />

    <div v-if="tabActive === 0" class="mt-6">
      <PageCalendarWeekly />
    </div>

    <div v-if="tabActive === 1" class="mt-6">
      <PageCalendarMonthly />
    </div>
  </section>
</template>
