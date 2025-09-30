<template>
  <div class="p-5">
    <h1 data-aos="fade-in" class="my-2 text-m-bold">Toast</h1>
    <div class="grid grid-cols-4 items-center gap-4">
      <UiToast toast-type="success" />
      <UiToast toast-type="info" />
      <UiToast toast-type="warning" />
      <UiToast toast-type="danger" />
    </div>

    <h1 class="my-2 text-m-bold">Badge</h1>
    <div class="flex gap-4 items-center gap-4">
      <div class="flex items-center gap-2">
        <UiBadge size="small" :badge-type="'danger'" />
        <UiBadge size="large" :badge-type="'danger'" />
      </div>
      <div class="flex items-center gap-2">
        <UiBadge size="small" :badge-type="'info'" />
        <UiBadge size="large" :badge-type="'info'" />
      </div>
      <div class="flex items-center gap-2">
        <UiBadge size="small" :badge-type="'neutral'" />
        <UiBadge size="large" :badge-type="'neutral'" />
      </div>
      <div class="flex items-center gap-2">
        <UiBadge size="small" :badge-type="'success'" />
        <UiBadge size="large" :badge-type="'success'" />
      </div>
      <div class="flex items-center gap-2">
        <UiBadge size="small" :badge-type="'warning'" />
        <UiBadge size="large" :badge-type="'warning'" />
      </div>
    </div>

    <h1 class="my-2 text-m-bold">Button Primary</h1>
    <div class="mb-2 flex gap-4 items-center">
      <UiButton button-type="primary" :text="'Button'" />
      <UiButton button-type="primary-outline" :text="'Button'" />
      <UiButton
        button-type="primary-none"
        :text="'Button'"
        icon-position="right"
      />
    </div>
    <div class="mb-4 flex gap-4 items-center">
      <UiButton :size="'small'" button-type="primary" :text="'Button'" />
      <UiButton
        :size="'small'"
        button-type="primary-outline"
        :text="'Button'"
      />
      <UiButton :size="'small'" button-type="primary-none" :text="'Button'" />
    </div>

    <h1 class="my-2 text-m-bold">Button Black</h1>
    <div class="mb-2 flex gap-4 items-center">
      <UiButton button-type="black" :text="'Button'" />
      <UiButton button-type="black-outline" :text="'Button'" />
      <UiButton
        button-type="black-none"
        :text="'Button'"
        icon-position="right"
      />
    </div>
    <div class="mb-4 flex gap-4 items-center">
      <UiButton :size="'small'" button-type="black" :text="'Button'" />
      <UiButton :size="'small'" button-type="black-outline" :text="'Button'" />
      <UiButton
        :size="'small'"
        button-type="black-none"
        :text="'Button'"
        icon-position="right"
      />
    </div>

    <h1 class="my-2 text-m-bold">Button Disable</h1>
    <div class="mb-2 flex gap-4 items-center">
      <UiButton button-type="disable" :text="'Button'" />
      <UiButton
        button-type="disable-none"
        :text="'Button'"
        icon-position="right"
      />
    </div>
    <div class="mb-4 flex gap-4 items-center">
      <UiButton :size="'small'" button-type="disable" :text="'Button'" />
      <UiButton
        :size="'small'"
        button-type="disable-none"
        :text="'Button'"
        icon-position="right"
      />
    </div>

    <h1 class="my-2 text-m-bold">Radio Button</h1>
    <div class="space-y-4">
      <!-- Dengan title + description -->
      <UiRadio
        v-model="selected"
        name="example"
        value="option1"
        label="Title"
        description="Description"
      />

      <!-- Hanya label -->
      <UiRadio v-model="selected" name="example" value="label1" label="Label" />

      <!-- Disabled -->
      <UiRadio
        v-model="selected"
        name="example"
        value="disabled"
        label="Title"
        description="Description"
        :disabled="true"
      />
    </div>
    <h1 class="my-2 text-m-bold">Checkbox</h1>

    <div class="space-y-4">
      <!-- Checkbox biasa -->
      <UiCheckbox
        v-model="agree"
        name="agree"
        label="Setuju"
        description="Saya setuju dengan ketentuan"
      />

      <!-- Checkbox default checked -->
      <UiCheckbox
        v-model="newsletter"
        name="newsletter"
        label="Langganan"
        :disabled="true"
        description="Terima email mingguan"
      />

      <!-- Checkbox indeterminate -->
      <UiCheckbox
        v-model="partial"
        name="partial"
        label="Sebagian"
        description="Status campuran"
        :indeterminate="true"
        :disabled="true"
      />

      <!-- Checkbox disabled -->
      <UiCheckbox
        v-model="later"
        label="Strip"
        description="Hanya contoh saja"
        :indeterminate="true"
      />
    </div>

    <h1 class="my-2 text-m-bold">Toggle</h1>
    <UiToggle v-model="toggle1" label="Caption" description="Description" />
  </div>

  <button
    class="px-4 py-2 bg-primary text-white rounded-lg"
    @click="showModal = true"
  >
    Open Modal
  </button>

  <ModalAction v-model="showModal" @submit="handleFormSubmit" />
</template>

<script setup>
import ModalAction from "~/components/global/ModalAction.vue";
definePageMeta({ layout: "default" });

const selected = ref("option1");
const agree = ref(true);
const newsletter = ref(true);
const partial = ref(true);
const later = ref(true);
const toggle1 = ref(true);

const showModal = ref(false);

const handleFormSubmit = () => {
  console.log("test");
};
</script>

<style lang="scss" scoped></style>
