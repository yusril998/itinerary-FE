import { ref } from "vue";
import { useUserStore } from "../stores/user";

// Global State
const firstname = ref("");
const lastname = ref("");
const email = ref("");
const dob = ref(null);
const phone = ref("");
const gender = ref(null);
const address = ref("");
const loading = ref(false);

export function useUser() {
  const { $api } = useNuxtApp();
  const useStore = useUserStore();

  const getMe = async () => {
    try {
      const res = await $api.get("/auth/me");
      firstname.value = res.name.split(" ")[0];
      lastname.value = res.name.split(" ")[1];
      email.value = res.email;
      phone.value = res.phone_number;
    } catch (error) {}
  };

  const editUser = async () => {
    loading.value = true;
    try {
      const res = await $api.put("user", {
        name: `${firstname.value} ${lastname.value}`,
        phone_number: phone.value,
      });
      console.log(res);
      getMe();
    } catch (error) {
    } finally {
      loading.value = false;
    }
  };

  return {
    getMe,
    editUser,
    firstname,
    lastname,
    email,
    phone,
    loading,
  };
}
