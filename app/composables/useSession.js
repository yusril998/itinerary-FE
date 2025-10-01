import { useAuthStore } from "~/stores/auth";

export const useSession = () => {
  const auth = useAuthStore();

  const saveSession = ({ tokenValue, userData, ttlMs }) => {
    if (!tokenValue || !userData) {
      throw new Error("Data session tidak lengkap");
    }
    auth.setAuth({ tokenValue, userData, ttlMs });
  };

  const clearSession = () => {
    auth.logout();
  };

  return { saveSession, clearSession };
};
