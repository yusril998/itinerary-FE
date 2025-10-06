import { defineStore } from "pinia";

const isLocalStorageAvailable = typeof localStorage !== "undefined";

export const useToastStore = defineStore("toast", {
  state: () => {
    return {
      showToast: false,
      message: "Toast Message",
      timer: 3000,
      type: "success",
    };
  },
  getters: {
    getToast: (state) => state.showToast || false,
  },
  actions: {
    handleShowToast(data) {
      this.showToast = data.isShow;
      this.message = data.message;
      this.type = data.type;

      setTimeout(() => {
        (this.showToast = false), (this.message = "Toast Message");
      }, data.timer || this.timer);
    },
    handleCloseToast() {
      this.showToast = false;
    },
  },
  persist: isLocalStorageAvailable
    ? { key: "nex.setting", paths: ["forbidden"], storage: localStorage }
    : false,
});
