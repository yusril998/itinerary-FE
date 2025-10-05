import { defineStore } from "pinia";

const isLocalStorageAvailable = typeof localStorage !== "undefined";

export const useUserStore = defineStore("user", {
  state: () => {
    return {
      user: null,
      differentUser: null,
      activeUser: null,
      modalConnect: false,
    };
  },
  getters: {
    getUser: (state) => state.user || null,
  },
  actions: {
    setUser(value) {
      this.user = value;
    },
    clear() {
      this.user = null;
    },
    handleDifferentUser(value) {
      this.differentUser = value;
    },
    setActiveUser(value) {
      this.activeUser = value;
    },
    setModalConnect(value) {
      this.modalConnect = value;
    },
  },
  persist: isLocalStorageAvailable
    ? { key: "nex.profile", paths: ["user"], storage: localStorage }
    : false,
});
