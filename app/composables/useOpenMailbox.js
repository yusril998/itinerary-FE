// composables/useOpenMailbox.js
export function useOpenMailbox() {
  const providerInbox = (email) => {
    const domain = (email?.split("@")[1] || "").toLowerCase();

    if (domain === "gmail.com" || domain.endsWith(".googlemail.com"))
      return "https://mail.google.com/mail/u/0/#inbox";

    if (["outlook.com", "hotmail.com", "live.com", "msn.com"].includes(domain))
      return "https://outlook.live.com/mail/0/";

    if (domain === "yahoo.com" || domain.endsWith(".yahoo.com"))
      return "https://mail.yahoo.com/";

    if (domain === "icloud.com" || domain === "me.com" || domain === "mac.com")
      return "https://www.icloud.com/mail/";

    if (domain === "proton.me" || domain === "protonmail.com")
      return "https://mail.proton.me/u/0/inbox";

    if (domain === "zohomail.com" || domain.endsWith(".zohomail.com"))
      return "https://mail.zoho.com/zm/";

    return "https://mail.google.com/mail/u/0/#inbox";
  };

  const openInbox = (email) => {
    if (process.client) {
      const url = providerInbox(email);
      window.open(url, "_blank", "noopener");
    }
  };

  const openComposer = (to, subject, body) => {
    if (!process.client) return;
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const href = `mailto:${to || ""}${
      params.toString() ? `?${params.toString()}` : ""
    }`;
    window.location.href = href;
  };

  return { openInbox, openComposer };
}
