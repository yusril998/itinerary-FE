import moment from "moment";
import { ref } from "vue";
import { useToastStore } from "../stores/toast";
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
const selectedFile = ref(null);
const previewUrl = ref(null);
const fileInput = ref(null);
const socialMedia = ref({
  facebook: "",
  instagram: "",
  tiktok: "",
  youtube: "",
});

// Object untuk menampung error validasi
const errors = ref({
  firstname: null,
  lastname: null,
  email: null,
  dob: null,
  phone: null,
  gender: null,
  socialMedia: {
    facebook: null,
    instagram: null,
    tiktok: null,
    youtube: null,
  },
});

const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;

export function useUser() {
  const { $api } = useNuxtApp();
  const toastStore = useToastStore();
  const user = useUserStore();
  const getMe = async () => {
    try {
      const res = await $api.get("/auth/me");
      user.setUser(res);
      firstname.value = res.name.split(" ")[0] || "";
      lastname.value = res.name.split(" ")[1] || "";
      email.value = res.email;
      let cleanPhone = res.phone_number
        ? res.phone_number.toString().replace(/\D/g, "")
        : "";

      if (cleanPhone.startsWith("62")) {
        cleanPhone = cleanPhone.slice(2);
      } else if (cleanPhone.startsWith("0")) {
        cleanPhone = cleanPhone.slice(1);
      }

      phone.value = cleanPhone;
      previewUrl.value = res.profile.photo;
      dob.value = moment(res.profile.birthday).format("YYYY-MM-DD");
      address.value = res.profile.address;
      gender.value = res.profile.gender;
      socialMedia.value.facebook = res.profile.facebook;
      socialMedia.value.instagram = res.profile.instagram;
      socialMedia.value.tiktok = res.profile.tiktok;
      socialMedia.value.youtube = res.profile.youtube;
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };

  const validateUser = () => {
    errors.value = {
      firstname: null,
      lastname: null,
      email: null,
      dob: null,
      phone: null,
      gender: null,
      socialMedia: {
        facebook: null,
        instagram: null,
        tiktok: null,
        youtube: null,
      },
    };

    let isValid = true;

    if (!firstname.value.trim()) {
      errors.value.firstname = "First name is required";
      isValid = false;
    }
    if (!lastname.value.trim()) {
      errors.value.lastname = "Last name is required";
      isValid = false;
    }
    if (!email.value.trim()) {
      errors.value.email = "Email is required";
      isValid = false;
    }
    if (!dob.value) {
      errors.value.dob = "Date of birth is required";
      isValid = false;
    }
    if (!phone.value.trim()) {
      errors.value.phone = "Phone number is required";
      isValid = false;
    } else {
      // --- ✨ Normalisasi nomor telepon ---
      let cleanPhone = phone.value.replace(/\D/g, ""); // hapus karakter non-digit

      if (cleanPhone.startsWith("62")) {
        cleanPhone = cleanPhone.slice(2);
      } else if (cleanPhone.startsWith("0")) {
        cleanPhone = cleanPhone.slice(1);
      }

      // Simpan hasil yang sudah dibersihkan
      phone.value = cleanPhone;

      // Cek panjang nomor
      if (cleanPhone.length < 8 || cleanPhone.length > 15) {
        errors.value.phone = "Invalid phone number length";
        isValid = false;
      }
    }
    if (!gender.value) {
      errors.value.gender = "Gender is required";
      isValid = false;
    }
    // url Pattern
    const patterns = {
      facebook: /^https?:\/\/(www\.)?facebook\.com\/.+$/i,
      instagram: /^https?:\/\/(www\.)?instagram\.com\/.+$/i,
      tiktok: /^https?:\/\/(www\.)?tiktok\.com\/.+$/i,
      youtube: /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\/.+$/i,
      x: /^https?:\/\/(www\.)?(x\.com|twitter\.com)\/.+$/i,
    };

    Object.entries(socialMedia.value).forEach(([key, value]) => {
      if (value && patterns[key]) {
        if (!patterns[key].test(value)) {
          errors.value.socialMedia[key] = `Invalid ${key} URL`;
          isValid = false;
        }
      }
    });

    return isValid;
  };

  const editUser = async () => {
    if (!validateUser()) return;

    loading.value = true;
    try {
      const formData = new FormData();
      formData.append("name", `${firstname.value} ${lastname.value}`);
      formData.append("phone_number", "62" + phone.value);
      formData.append("birthday", dob.value);
      formData.append("gender", gender.value);
      formData.append("address", address.value || "");
      formData.append("facebook", socialMedia.value.facebook || "");
      formData.append("instagram", socialMedia.value.instagram || "");
      formData.append("tiktok", socialMedia.value.tiktok || "");
      formData.append("youtube", socialMedia.value.youtube || "");
      if (selectedFile.value) {
        formData.append("photo", selectedFile.value);
      }

      await $api.put("user", formData);
      await getMe();
      errors.value = {
        firstname: null,
        lastname: null,
        email: null,
        dob: null,
        phone: null,
        gender: null,
      };
      toastStore.handleShowToast({
        isShow: true,
        message: "Profile updated successfully!",
        timer: 3000,
        type: "success",
      });
    } catch (error) {
      toastStore.handleShowToast({
        isShow: true,
        message: "Profile update failed!",
        timer: 3000,
        type: "danger",
      });
    } finally {
      loading.value = false;
    }
  };

  const openFilePicker = () => {
    fileInput.value?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toastStore.handleShowToast({
        isShow: true,
        message: "Only JPG and PNG files are allowed",
        timer: 3000,
        type: "danger",
      });
      if (fileInput.value) fileInput.value.value = "";
      return;
    }

    if (file.size > 1_048_576) {
      toastStore.handleShowToast({
        isShow: true,
        message: "File size must be less than 1 MB",
        timer: 3000,
        type: "danger",
      });
      if (fileInput.value) fileInput.value.value = "";
      return;
    }

    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
    editUser();
  };

  const removePhoto = () => {
    selectedFile.value = null;
    editUser();
  };

  return {
    getMe,
    editUser,
    openFilePicker,
    handleFileChange,
    removePhoto,
    firstname,
    lastname,
    email,
    gender,
    address,
    dob,
    phone,
    loading,
    selectedFile,
    previewUrl,
    fileInput,
    socialMedia,
    errors, // <-- expose errors ke komponen
  };
}
