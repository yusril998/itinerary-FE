<template>
  <section class="bg-white w-full rounded-3xl overflow-y-visible">
    <div class="p-6">
      <div class="flex items-center justify-between mb-7">
        <h1 class="heading-xs font-semibold">Personal Information</h1>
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

        <UiDropdown
          v-model="gender"
          :options="list"
          :searchable="false"
          :error="errors.gender"
          label="Gender"
          :errors="errors.gender"
          placeholder="Select Gender"
        />
        <UiInputPhone
          label="Phone Number"
          v-model="phone"
          placeholder="812-3456-7890"
          default-country="ID"
          :error="errors.phone"
          @countryChange="handleCountryChange"
        />

        <UiInput
          label="Email"
          :error="errors.email"
          :disabled="true"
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
        <div class="col-span-2">
          <UiInput
            label="Address"
            v-model="address"
            placeholder="Enter your address"
          />
        </div>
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

const isConfirmModal = ref(false);

const selectedCountry = ref(null);

function handleCountryChange(country) {
  selectedCountry.value = country;
  console.log("Negara dipilih:", country);
}

watch(
  phone,
  (val) => {
    phone.value = val.replace("0", ""); // hapus semua 0 di awal

    // Jika user mencoba mengetik prefix yang dilarang
    if (val.startsWith("0")) {
      console.log(typeof val);
    }

    if (val.startsWith("62")) {
      phone.value = val.replace(/^62+/, ""); // hapus prefix 62
    }

    if (val.startsWith("+62")) {
      phone.value = val.replace(/^\+62+/, ""); // hapus prefix +62
    }
  },
  { immediate: true }
);

const list = ref([
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
]);
</script>

<style lang="scss" scoped></style>
