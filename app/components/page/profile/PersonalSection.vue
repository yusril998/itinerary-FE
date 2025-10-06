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
        :error="errors.firstname"
        placeholder="First name"
      />
      <UiInput
        label="Last Name"
        :error="errors.lastname"
        v-model="lastname"
        placeholder="Last name"
      />
      <UiInput
        label="Email"
        :error="errors.email"
        v-model="email"
        placeholder="Enter your email"
      />
      <UiInput
        type="date"
        v-model="dob"
        label="Date of Birth"
        class="w-full"
        :error="errors.dob"
      />
      <UiDropdown
        v-model="gender"
        :options="list"
        :searchable="false"
        :error="errors.gender"
        label="Gender"
        :errors="errors.gender"
        placeholder="Select Gender"
      />
      <UiInput
        label="Phone Number"
        v-model="phone"
        :error="errors.phone"
        placeholder="Enter your phone number"
      />
      <div class="col-span-2">
        <UiInput
          label="Address"
          v-model="address"
          placeholder="Enter your address"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { Edit02Icon } from "@hugeicons/core-free-icons";
import { useUser } from "../../../composables/useUser";
import UiInput from "../../ui/Input.vue";

const {
  firstname,
  lastname,
  email,
  phone,
  gender,
  address,
  dob,
  editUser,
  errors,
} = useUser();

const list = ref([
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]);
</script>

<style lang="scss" scoped></style>
