export const useSession = () => {
  const saveSession = ({ access_token, expires_at }) => {
    try {
      const tokenCookie = useCookie("access_token", {
        path: "/",
        sameSite: "lax",
        maxAge: expires_at
          ? Math.floor((new Date(expires_at) - new Date()) / 1000)
          : 60 * 60 * 24,
      });

      tokenCookie.value = access_token;
    } catch (error) {}
  };

  const clearSession = () => {
    const tokenCookie = useCookie("access_token");
    tokenCookie.value = null;
  };

  const getSession = () => {
    const tokenCookie = useCookie("access_token");
    return tokenCookie.value;
  };

  return { saveSession, clearSession, getSession };
};
