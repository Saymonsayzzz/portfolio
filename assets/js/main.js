(function () {
  document.documentElement.classList.add("js");

  const STORAGE_KEY = "portfolio-lang";
  const dict = window.PORTFOLIO_I18N;
  const caseDict = window.CASE_I18N || {};

  function detectLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (err) {
      /* file:// may block storage */
    }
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
      // Keep thumb width fixed to the equal button slots so the header doesn't jump.
      thumb.style.width = "42px";
      thumb.style.transform = `translateX(${Math.max(0, active.offsetLeft - pad)}px)`;
    });
  }

  function applyCommon() {
    document.documentElement.lang = lang;
    const caseNav = document.querySelector(".header-cases");
    if (caseNav) caseNav.setAttribute("aria-label", t("navCases"));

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

  const LAYOUT_LOCK_SELECTORS = [
    ".hero",
    ".hero-lead",
    ".case-card",
    ".case-card__body",
    ".case-title-block",
    ".case-section",
    ".case-pager",
    ".footer__inner",
  ];

  function markFadeTargets() {
    document
      .querySelectorAll("main, .footer__inner, .footer__bar, .brand, .year-tag, .hero-lead, .case-card__body, .case-title-block")
      .forEach((el) => el.classList.add("lang-fade-target"));
  }

  function lockLayoutHeights() {
    return [...document.querySelectorAll(LAYOUT_LOCK_SELECTORS.join(","))].map((el) => {
      const from = el.getBoundingClientRect().height;
      el.style.boxSizing = "border-box";
      el.style.height = `${from}px`;
      el.style.overflow = "hidden";
      return { el, from };
    });
  }

  function releaseLayoutHeights(locks) {
    locks.forEach(({ el, from }) => {
      el.style.height = "auto";
      const to = el.getBoundingClientRect().height;
      el.style.height = `${from}px`;
      void el.offsetHeight;
      el.style.height = `${to}px`;
    });

    window.setTimeout(() => {
      locks.forEach(({ el }) => {
        el.style.height = "";
        el.style.overflow = "";
        el.style.boxSizing = "";
      });
    }, 520);
  }

  function applyLocale() {
    applyCommon();
    applyCasePage();
  }

  let langBusy = false;
  async function setLang(next) {
    if (!next || next === lang || langBusy) {
      syncLangSwitch();
      return;
    }

    langBusy = true;

    const prefersReduced = prefersReducedMotion();
    if (prefersReduced) {
      lang = next;
      localStorage.setItem(STORAGE_KEY, lang);
      applyLocale();
      playHeroScramble();
      langBusy = false;
      return;
    }

    if (typeof document.startViewTransition === "function") {
      document.documentElement.classList.add("lang-vt");
      // Move the toggle thumb immediately; keep page copy for the transition snapshot.
      const previous = lang;
      lang = next;
      localStorage.setItem(STORAGE_KEY, lang);
      syncLangSwitch();
      lang = previous;
      try {
        const transition = document.startViewTransition(() => {
          lang = next;
          applyLocale();
          playHeroScramble();
        });
        await transition.finished;
      } catch {
        lang = next;
        localStorage.setItem(STORAGE_KEY, lang);
        applyLocale();
        playHeroScramble();
      }
      document.documentElement.classList.remove("lang-vt");
      langBusy = false;
      return;
    }

    lang = next;
    localStorage.setItem(STORAGE_KEY, lang);
    syncLangSwitch();

    const locks = lockLayoutHeights();
    document.documentElement.classList.add("lang-switching");
    await new Promise((resolve) => window.setTimeout(resolve, 220));
    applyLocale();
    playHeroScramble();
    requestAnimationFrame(() => {
      releaseLayoutHeights(locks);
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("lang-switching");
        langBusy = false;
      });
    });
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
    const nodes = document.querySelectorAll(".case-section");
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

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function setupCaseStack() {
    const stack = document.querySelector(".cases--stack");
    if (!stack) return;

    const cards = [...stack.querySelectorAll(".case-card")];
    if (cards.length < 2) return;

    const mqMobile = window.matchMedia("(max-width: 767px)");
    let raf = 0;
    let active = true;
    const state = cards.map(() => ({ scale: 1, dim: 0 }));

    function easeSmooth(t) {
      return t * t * (3 - 2 * t);
    }

    function canScale() {
      return active && !prefersReducedMotion() && !mqMobile.matches;
    }

    function resetCards() {
      state.forEach((s) => {
        s.scale = 1;
        s.dim = 0;
      });
      cards.forEach((card) => {
        card.style.removeProperty("--stack-scale");
        card.style.removeProperty("--stack-dim");
        card.style.removeProperty("--stack-bright");
        card.style.transform = "";
        card.style.filter = "";
        card.style.opacity = "";
        const inner = card.querySelector(".case-card__inner");
        if (!inner) return;
        inner.style.transform = "";
        inner.style.filter = "";
        inner.style.opacity = "";
      });
    }

    function stickyFits() {
      if (!mqMobile.matches || prefersReducedMotion()) return true;
      const tallest = Math.max(...cards.map((c) => c.offsetHeight));
      const room = window.innerHeight - 72;
      return tallest <= room * 0.92;
    }

    function updateStack() {
      raf = 0;
      if (!canScale()) {
        resetCards();
        return;
      }

      const styles = getComputedStyle(stack);
      const topBase = parseFloat(styles.getPropertyValue("--stack-top-base")) || 88;
      const step = parseFloat(styles.getPropertyValue("--stack-step")) || 28;
      let moving = false;

      cards.forEach((card, i) => {
        const inner = card.querySelector(".case-card__inner");
        const next = cards[i + 1];
        let targetScale = 1;
        let targetDim = 0;
        if (next) {
          const stickyTop = topBase + i * step;
          const nextTop = next.getBoundingClientRect().top;
          const span = Math.max(180, card.offsetHeight);
          const raw = clamp(1 - (nextTop - stickyTop) / span, 0, 1);
          const progress = easeSmooth(raw);
          targetScale = 1 - progress * 0.05;
          targetDim = progress * 0.22;
        }
        const s = state[i];
        s.scale += (targetScale - s.scale) * 0.28;
        s.dim += (targetDim - s.dim) * 0.28;
        if (Math.abs(targetScale - s.scale) > 0.0005 || Math.abs(targetDim - s.dim) > 0.0005) {
          moving = true;
        } else {
          s.scale = targetScale;
          s.dim = targetDim;
        }
        const scale = s.scale.toFixed(4);
        const dim = s.dim.toFixed(4);
        card.style.setProperty("--stack-scale", scale);
        card.style.setProperty("--stack-dim", dim);
        if (inner) {
          inner.style.transform = `scale(${scale})`;
          inner.style.filter = "";
        }
      });

      if (moving) raf = requestAnimationFrame(updateStack);
    }

    function onScroll() {
      if (raf) return;
      raf = requestAnimationFrame(updateStack);
    }

    function syncMode() {
      const fallback = mqMobile.matches && !prefersReducedMotion() && !stickyFits();
      stack.classList.toggle("is-stack-fallback", fallback);
      active = !prefersReducedMotion() && !fallback;
      if (!canScale()) {
        resetCards();
        return;
      }
      updateStack();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncMode);
    if (typeof mqMobile.addEventListener === "function") {
      mqMobile.addEventListener("change", syncMode);
    } else if (typeof mqMobile.addListener === "function") {
      mqMobile.addListener(syncMode);
    }

    syncMode();
  }

  function setupHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupCaseNav() {
    const nav = document.querySelector(".header-cases");
    const stack = document.querySelector(".cases--stack");
    if (!nav || !stack) return;
    const links = [...nav.querySelectorAll("[data-case-jump]")];
    if (!links.length) return;
    const cards = links
      .map((el) => stack.querySelector(`.case-card[data-case="${el.dataset.caseJump}"]`))
      .filter(Boolean);
    if (!cards.length) return;

    let flowTops = [];

    function stickyTop(i) {
      const styles = getComputedStyle(stack);
      const base = parseFloat(styles.getPropertyValue("--stack-top-base")) || 88;
      const step = parseFloat(styles.getPropertyValue("--stack-step")) || 28;
      return base + i * step;
    }

    function refreshTops() {
      const gap = parseFloat(getComputedStyle(stack).rowGap || getComputedStyle(stack).gap) || 0;
      let y = stack.getBoundingClientRect().top + window.scrollY;
      flowTops = cards.map((card, i) => {
        const top = y;
        y += card.offsetHeight + (i < cards.length - 1 ? gap : 0);
        return top;
      });
    }

    function clearCaseHash() {
      if (!location.hash) return;
      const clean = location.href.replace(/#.*$/, "");
      try {
        history.replaceState(null, "", clean);
      } catch (err) {
        /* file:// may reject replaceState */
      }
    }

    function jumpToIndex(i) {
      if (i < 0 || i >= cards.length) return;
      const name = cards[i].getAttribute("data-case");
      if (typeof window.jumpToCase === "function") window.jumpToCase(name);
      else {
        clearCaseHash();
        refreshTops();
        const y = Math.max(0, Math.round(flowTops[i] - stickyTop(i)));
        const html = document.documentElement;
        const body = document.body;
        const root = document.scrollingElement || html;
        html.style.scrollBehavior = "auto";
        body.style.scrollBehavior = "auto";
        root.scrollTop = y;
        if (root !== body) body.scrollTop = y;
        window.scrollTo(0, y);
      }
      window.dispatchEvent(new Event("scroll"));
      const active = document.activeElement;
      if (active && nav.contains(active) && typeof active.blur === "function") active.blur();
    }

    nav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-case-jump]");
      if (!btn || !nav.contains(btn)) return;
      const name = btn.getAttribute("data-case-jump");
      const i = cards.findIndex((card) => card.getAttribute("data-case") === name);
      if (i < 0) return;
      jumpToIndex(i);
    });

    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.defaultPrevented) return;
        const over = e.target && e.target.closest && e.target.closest(".cases--stack, .site-header");
        if (!over) return;
        const root = document.scrollingElement || document.documentElement;
        const dy =
          e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
        if (!dy) return;
        const max = Math.max(0, root.scrollHeight - window.innerHeight);
        const next = Math.max(0, Math.min(max, root.scrollTop + dy));
        if (next === root.scrollTop) return;
        e.preventDefault();
        root.scrollTop = next;
      },
      { passive: false, capture: true }
    );

    function updateActive() {
      if (!flowTops.length) refreshTops();
      const y = window.scrollY + 8;
      let current = 0;
      flowTops.forEach((top, i) => {
        if (y >= top - stickyTop(i)) current = i;
      });
      const inCases = y >= flowTops[0] - stickyTop(0) - 40;
      links.forEach((el, i) => el.classList.toggle("is-active", inCases && i === current));
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", () => {
      refreshTops();
      updateActive();
    });
    window.addEventListener("hashchange", () => {
      clearCaseHash();
    });
    stack.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", refreshTops, { once: true });
    });
    refreshTops();
    updateActive();
    clearCaseHash();
  }

  const SCRAMBLE_GLYPHS = {
    ru: "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯабвгдежзиклмнопрстуфхцчшэюя0123456789#%&*+=/<>",
    en: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=/<>",
  };

  let scrambleToken = 0;

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function isStaticScrambleChar(ch) {
    return ch === " " || ch === "\u00a0" || /[\p{P}\p{S}]/u.test(ch);
  }

  function whenFontsReady(cb) {
    let done = false;
    const run = () => {
      if (done) return;
      done = true;
      cb();
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(run).catch(run);
    }
    window.setTimeout(run, 400);
  }

  function decodeScramble(els, glyphs, token, done) {
    const cells = [];
    const texts = els.map((el) => el.textContent);

    els.forEach((el, li) => {
      const full = texts[li];
      let word = null;
      el.setAttribute("aria-label", full.replace(/\u00a0/g, " "));
      el.textContent = "";

      full.split("").forEach((ch, i) => {
        const cell = document.createElement("span");
        cell.setAttribute("aria-hidden", "true");
        cell.textContent = ch;

        if (isStaticScrambleChar(ch)) {
          cell.className = "sc ok";
          el.appendChild(cell);
          word = null;
          return;
        }

        if (!word) {
          word = document.createElement("span");
          word.className = "sw";
          el.appendChild(word);
        }
        cell.className = "sc";
        word.appendChild(cell);
        cells.push({
          el: cell,
          to: ch,
          at: 60 + li * 70 + i * 16 + Math.random() * 200,
          tick: 0,
          done: false,
        });
      });
    });

    const widths = cells.map((c) => c.el.getBoundingClientRect().width);
    cells.forEach((c, k) => {
      c.el.style.width = `${widths[k].toFixed(2)}px`;
      c.el.classList.add("is-run");
    });

    let t0 = null;
    function frame(t) {
      if (token !== scrambleToken) return;
      if (t0 === null) t0 = t;
      const now = t - t0;
      let left = 0;

      cells.forEach((c) => {
        if (c.done) return;
        if (now >= c.at) {
          c.done = true;
          c.el.textContent = c.to;
          c.el.className = "sc is-run ok";
        } else {
          left += 1;
          if (now >= c.tick) {
            c.el.textContent = glyphs[(Math.random() * glyphs.length) | 0];
            c.tick = now + 50;
          }
        }
      });

      if (left) {
        requestAnimationFrame(frame);
      } else {
        els.forEach((el, li) => {
          el.textContent = texts[li];
          el.removeAttribute("aria-label");
        });
        if (done) done();
      }
    }

    requestAnimationFrame(frame);
  }

  function playHeroScramble({ waitFonts = false } = {}) {
    const title = document.querySelector(".hero h1");
    const lead = document.querySelector(".hero-lead");
    if (!title || !lead) return;

    const token = ++scrambleToken;
    title.textContent = t("hello");
    lead.textContent = t("lead");

    const reveal = () => {
      title.classList.add("is-decode-on");
      lead.classList.add("is-decode-on");
    };

    reveal();

    if (prefersReducedMotion()) return;

    const run = () => {
      if (token !== scrambleToken) return;
      title.textContent = t("hello");
      lead.textContent = t("lead");
      reveal();
      const glyphs = SCRAMBLE_GLYPHS[lang] || SCRAMBLE_GLYPHS.en;
      decodeScramble([title, lead], glyphs, token);
    };

    if (waitFonts) whenFontsReady(run);
    else run();
  }

  function boot() {
    try {
      setupLangSwitch();
    } catch (err) {}
    try {
      setupCopyMail();
    } catch (err) {}
    try {
      setupReveal();
    } catch (err) {}
    try {
      setupCaseStack();
    } catch (err) {}
    try {
      setupHeader();
    } catch (err) {}
    try {
      setupCaseNav();
    } catch (err) {}
    try {
      applyCommon();
      applyCasePage();
    } catch (err) {}
    try {
      playHeroScramble({ waitFonts: true });
    } catch (err) {
      const title = document.querySelector(".hero h1");
      const lead = document.querySelector(".hero-lead");
      if (title) title.classList.add("is-decode-on");
      if (lead) lead.classList.add("is-decode-on");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
