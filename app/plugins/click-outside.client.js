export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("click-outside", {
    beforeMount(el, binding) {
      // Normalisasi value: bisa function atau object { handler, include, esc }
      const normalize = (v) =>
        typeof v === "function"
          ? { handler: v, include: [], esc: false }
          : {
              handler: v?.handler,
              include: Array.isArray(v?.include) ? v.include : [],
              esc: !!v?.esc,
            };

      const opts = normalize(binding.value);
      if (typeof opts.handler !== "function") {
        console.warn("[v-click-outside] 'handler' harus function");
        return;
      }

      const isInIncluded = (target) =>
        opts.include.some((refEl) => {
          const n = refEl?.$el ?? refEl; // dukung ref komponen/DOM
          return n && typeof n.contains === "function" && n.contains(target);
        });

      // Simpan agar bisa dihapus saat unmounted/updated
      el.__vClickOutside__ = (e) => {
        const target = e.target;
        if (!target) return;

        // jika klik di dalam el atau di area include -> abaikan
        if (el.contains(target) || isInIncluded(target)) return;

        // else panggil handler
        opts.handler(e);
      };

      // Escape handler (opsional)
      el.__vClickOutsideEsc__ = (e) => {
        if (opts.esc && e.key === "Escape") {
          opts.handler(e);
        }
      };

      // Pakai capture biar kejadian sebelum bubbling menutup/ubah DOM lain
      document.addEventListener("pointerdown", el.__vClickOutside__, true);
      document.addEventListener("keydown", el.__vClickOutsideEsc__);
      // simpan opsi agar bisa diupdate
      el.__vClickOutsideOpts__ = opts;
    },

    updated(el, binding) {
      // Update opsi saat binding berubah
      const normalize = (v) =>
        typeof v === "function"
          ? { handler: v, include: [], esc: false }
          : {
              handler: v?.handler,
              include: Array.isArray(v?.include) ? v.include : [],
              esc: !!v?.esc,
            };
      el.__vClickOutsideOpts__ = normalize(binding.value);
    },

    unmounted(el) {
      document.removeEventListener("pointerdown", el.__vClickOutside__, true);
      document.removeEventListener("keydown", el.__vClickOutsideEsc__);
      delete el.__vClickOutside__;
      delete el.__vClickOutsideEsc__;
      delete el.__vClickOutsideOpts__;
    },
  });
});
