(function () {
  const STORAGE_KEY = "portfolio-lang";
  const dict = window.PORTFOLIO_I18N;
  const caseDict = window.CASE_I18N || {};

  function detectLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ru" || saved === "en") return saved;
    const nav = (navigator.language || "en").toLowerCase();
    return nav.startsWith("ru") ? "ru" : "en";
  }

  let lang = detectLang();

  function t(key) {
    return (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || key;
  }

  function syncLangSwitch() {
    document.querySelectorAll(".lang-switch").forEach((sw) => {
      sw.dataset.lang = lang;
      let thumb = sw.querySelector(".lang-switch__thumb");
      if (!thumb) {
        thumb = document.createElement("span");
        thumb.className = "lang-switch__thumb";
        thumb.setAttribute("aria-hidden", "true");
        sw.prepend(thumb);
      }
      const active = sw.querySelector(`button[data-lang="${lang}"]`);
      sw.querySelectorAll("button").forEach((btn) => {
        const on = btn.dataset.lang === lang;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (!active) return;
      const pad = parseFloat(getComputedStyle(sw).paddingLeft) || 4;
      thumb.style.width = `${active.offsetWidth}px`;
      thumb.style.transform = `translateX(${Math.max(0, active.offsetLeft - pad)}px)`;
    });
  }

  function applyCommon() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = t(key);
      if (el.dataset.i18nHtml === "true") el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    syncLangSwitch();
  }

  function applyCasePage() {
    const root = document.querySelector("[data-case]");
    if (!root) return;
    const slug = root.getAttribute("data-case");
    const pack = caseDict[slug] && caseDict[slug][lang];
    if (!pack) return;
    root.querySelectorAll("[data-case-i18n]").forEach((el) => {
      const key = el.getAttribute("data-case-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    const title = pack.title;
    if (title) document.title = `${title} · ${t("brand")}`;
  }

  function markFadeTargets() {
    document.querySelectorAll("main, .footer__inner, .footer__bar, .brand, .year-tag").forEach((el) => {
      el.classList.add("lang-fade-target");
    });
  }

  let langTimer = 0;
  function setLang(next) {
    if (!next || next === lang) {
      syncLangSwitch();
      return;
    }
    clearTimeout(langTimer);
    document.documentElement.classList.add("lang-switching");
    lang = next;
    localStorage.setItem(STORAGE_KEY, lang);
    syncLangSwitch();
    langTimer = window.setTimeout(() => {
      applyCommon();
      applyCasePage();
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("lang-switching");
      });
    }, 140);
  }

  function setupLangSwitch() {
    markFadeTargets();
    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    window.addEventListener("resize", syncLangSwitch);
  }

  function setupCopyMail() {
    const toast = document.getElementById("toast");
    document.querySelectorAll("[data-copy-email]").forEach((el) => {
      el.addEventListener("click", async (e) => {
        e.preventDefault();
        const email = el.getAttribute("data-copy-email");
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = email;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        if (toast) {
          toast.textContent = t("ctaCopied");
          toast.classList.add("is-on");
          clearTimeout(toast._timer);
          toast._timer = setTimeout(() => toast.classList.remove("is-on"), 1800);
        }
      });
    });
  }

  function setupReveal() {
    const nodes = document.querySelectorAll(".case-card, .case-section");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((n) => io.observe(n));
  }

  function setupHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupLangSwitch();
    setupCopyMail();
    setupReveal();
    setupHeader();
    applyCommon();
    applyCasePage();
  });
})();
