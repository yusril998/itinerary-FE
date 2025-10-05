<template>
  <section class="bg-white w-full rounded-3xl overflow-y-visible p-6">
    <div class="flex items-center justify-between mb-7">
      <h1 class="heading-xs font-semibold">Personal Information</h1>
      <UiButton
        @click="editUser"
        buttonType="primary-none"
        text="Edit"
        iconPosition="left"
        :icon="Edit02Icon"
      />
    </div>
    <div class="grid grid-cols-2 gap-6">
      <UiInput
        label="First Name"
        v-model="firstname"
        placeholder="First name"
      />
      <UiInput label="Last Name" v-model="lastname" placeholder="Last name" />
      <UiInput label="Email" v-model="email" placeholder="Enter your email" />
      <UiInputDate label="Date of Birth" class="w-full" />
      <UiDropdown
        v-model="departure"
        :options="list"
        :searchable="false"
        label="Gender"
        placeholder="Select Gender"
      />
      <UiInput
        label="Phone Number"
        v-model="phone"
        placeholder="Enter your phone number"
      />
      <div class="col-span-2">
        <UiInput label="Address" placeholder="Enter your address" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { Edit02Icon } from "@hugeicons/core-free-icons";
import { useUser } from "../../../composables/useUser";

const { firstname, lastname, email, phone, editUser } = useUser();

const departure = ref(null);

const list = ref([
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]);
</script>

<style lang="scss" scoped></style>
