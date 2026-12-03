(() => {
  const UI = {
    ru: {
      brand: "Семён Шевченко",
      deckLabel: "Interview · 3 cases",
      jumpHub: "Обзор",
      jumpKassa: "Касса",
      jumpChallenge: "Челлендж",
      jumpHome: "Partner",
      coverEyebrow: "Product design · interview",
      coverTitle: "Три кейса с полным контекстом",
      coverLead:
        "Касса · Ежедневный челлендж · Partner Home. Внутри каждого раздела — problem → research → bets → decisions → solution visuals → results.",
      coverRole: "Product Designer · 5+ лет · fintech / payments / complex web",
      coverHint: "1 / 2 / 3 — раздел · ← → слайды · F fullscreen",
      indexEyebrow: "Разделы",
      indexTitle: "Переключайтесь между кейсами в шапке",
      indexHint: "Каждый раздел — отдельная глава презентации. Стрелки листают только внутри неё.",
      role: "Роль",
      product: "Продукт",
      team: "Команда",
      status: "Статус",
      problem: "Проблема",
      research: "Исследование",
      insight: "Инсайт",
      decisions: "Решения",
      solution: "Решение",
      results: "Результаты",
      timeline: "Таймлайн",
      now: "Сейчас",
      chose: "Выбрали",
      dropped: "Отказались",
      why: "Почему",
      metrics: "Метрики",
      closeEyebrow: "Спасибо",
      closeTitle: "Готов разобрать любой раздел глубже",
      closePortfolio: "Портфолио →",
      sectionHub: "Обзор",
      sectionKassa: "01 · Касса",
      sectionChallenge: "02 · Челлендж",
      sectionHome: "03 · Partner",
      titles: {
        kassa: "Сначала показать, как вывести. Потом просить внести",
        challenge: "Награда за сегодня. Повод вернуться завтра",
        home: "Новичку — первый шаг. Партнёру — его цифры",
      },
    },
    en: {
      brand: "Semyon Shevchenko",
      deckLabel: "Interview · 3 cases",
      jumpHub: "Overview",
      jumpKassa: "Cashier",
      jumpChallenge: "Challenge",
      jumpHome: "Partner",
      coverEyebrow: "Product design · interview",
      coverTitle: "Three cases with full context",
      coverLead:
        "Cashier · Daily challenge · Partner Home. Inside each section: problem → research → bets → decisions → solution visuals → results.",
      coverRole: "Product Designer · 5+ years · fintech / payments / complex web",
      coverHint: "1 / 2 / 3 — section · ← → slides · F fullscreen",
      indexEyebrow: "Sections",
      indexTitle: "Jump between cases in the header",
      indexHint: "Each section is its own chapter. Arrows move only inside the active chapter.",
      role: "Role",
      product: "Product",
      team: "Team",
      status: "Status",
      problem: "Challenge",
      research: "Research",
      insight: "Insight",
      decisions: "Decisions",
      solution: "Solution",
      results: "Results",
      timeline: "Timeline",
      now: "Now",
      chose: "Chose",
      dropped: "Dropped",
      why: "Why",
      metrics: "Metrics",
      closeEyebrow: "Thanks",
      closeTitle: "Happy to go deeper on any section",
      closePortfolio: "Portfolio →",
      sectionHub: "Overview",
      sectionKassa: "01 · Cashier",
      sectionChallenge: "02 · Challenge",
      sectionHome: "03 · Partner",
      titles: {
        kassa: "Show how to withdraw first. Then ask to deposit",
        challenge: "A reward for today. A reason to return tomorrow",
        home: "A first step for newcomers. Numbers for partners",
      },
    },
  };

  const RESULT_HINTS = /стал|стали|результат|цели|поощряет|доля|FTD|конверс|сейчас|discovery|дискавери|год от|месяц/i;
  const RESEARCH_HINTS = /пугал|направлен|кешбек не может|одна страница|две ставки|жертвовало/i;

  const deckEl = document.getElementById("deck");
  const progressBar = document.getElementById("progressBar");
  const slideCount = document.getElementById("slideCount");
  const sectionPill = document.getElementById("sectionPill");
  const langSwitch = document.querySelector(".lang-switch");
  const jumpButtons = [...document.querySelectorAll("[data-jump]")];

  let lang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "ru";
  let content = null;
  let slides = [];
  let index = 0;

  function t(key) {
    return UI[lang][key];
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBig(text) {
    const m = String(text).match(/^(\d[\d.,]*\s*%?|3 из 4|4 из 5)\s*(.*)$/);
    if (!m) return `<p class="big">${esc(text)}</p>`;
    return `<p class="big"><span class="num">${esc(m[1])}</span> ${esc(m[2])}</p>`;
  }

  function figureHTML(fig, wide = false) {
    if (!fig) return "";
    return `<figure class="slide-visual${wide ? " slide-visual--wide" : ""}">
      <img src="${esc(fig.src)}" alt="${esc(fig.alt || "")}" />
      ${fig.cap ? `<figcaption>${esc(fig.cap)}</figcaption>` : ""}
    </figure>`;
  }

  function figuresPair(figs) {
    if (!figs?.length) return "";
    if (figs.length === 1) return figureHTML(figs[0], true);
    return `<div class="visual-pair">${figs
      .slice(0, 2)
      .map((f) => figureHTML(f))
      .join("")}</div>`;
  }

  function metaGrid(meta) {
    if (!meta?.length) return "";
    return `<div class="meta-grid">${meta
      .map(
        (m) => `<div><span>${esc(m.k)}</span><strong>${esc(m.v)}</strong></div>`
      )
      .join("")}</div>`;
  }

  function cardsHTML(cards) {
    if (!cards?.length) return "";
    return `<div class="stat-grid">${cards
      .map(
        (c) => `<article><span class="k">${esc(c.k)}</span><b>${esc(c.v)}</b><span class="c">${esc(c.c)}</span></article>`
      )
      .join("")}</div>`;
  }

  function beatPhase(title) {
    if (/ставк/i.test(title)) return "insight";
    if (/жертвовал/i.test(title)) return "decisions";
    if (RESULT_HINTS.test(title) && !/пугал|направлен|страница обслуживала/i.test(title)) return "results";
    if (RESEARCH_HINTS.test(title)) return "research";
    return "solution";
  }

  function phaseLabel(phase) {
    return t(phase);
  }

  function buildSlides(data) {
    const out = [];

    out.push({
      section: "hub",
      html: `<div class="slide__inner slide__inner--cover">
        <p class="eyebrow">${esc(t("coverEyebrow"))}</p>
        <h1>${esc(t("coverTitle"))}</h1>
        <p class="lead">${esc(t("coverLead"))}</p>
        <div class="cover-meta">
          <span>${esc(t("coverRole"))}</span>
          <span class="hint">${esc(t("coverHint"))}</span>
        </div>
      </div>`,
    });

    out.push({
      section: "hub",
      html: `<div class="slide__inner">
        <p class="eyebrow">${esc(t("indexEyebrow"))}</p>
        <h2>${esc(t("indexTitle"))}</h2>
        <p class="muted">${esc(t("indexHint"))}</p>
        <div class="index-list">
          ${data.index
            .map((row) => {
              const enTitle = UI.en.titles[row.id];
              const titleLine = lang === "en" && enTitle ? enTitle : row.t;
              return `<button type="button" class="index-card" data-go="${esc(row.id)}">
                <div class="n mono">${esc(row.n)}</div>
                <div class="t">${esc(titleLine)}</div>
                <div class="s">${esc(row.s)}</div>
              </button>`;
            })
            .join("")}
        </div>
      </div>`,
    });

    for (const sid of ["kassa", "challenge", "home"]) {
      const c = data.cases[sid];
      const title = lang === "en" ? UI.en.titles[sid] : c.title;

      out.push({
        section: sid,
        html: `<div class="slide__inner${c.hero_imgs?.[0] ? " slide__inner--split" : ""}">
          <div>
            <p class="eyebrow case-tag">${esc(c.label)}</p>
            <h1>${esc(title)}</h1>
            <p class="lead">${esc(c.lead)}</p>
            ${metaGrid(c.meta)}
          </div>
          ${c.hero_imgs?.[0] ? figureHTML(c.hero_imgs[0]) : ""}
        </div>`,
      });

      if (c.cards?.length) {
        out.push({
          section: sid,
          html: `<div class="slide__inner">
            <p class="eyebrow">${esc(t("metrics"))}</p>
            <h2>${esc(title)}</h2>
            ${cardsHTML(c.cards)}
          </div>`,
        });
      }

      const p = c.problem;
      out.push({
        section: sid,
        html: `<div class="slide__inner${p.figs?.[0] ? " slide__inner--split" : ""}">
          <div>
            <p class="eyebrow">${esc(t("problem"))}</p>
            <h2>${esc(p.title)}</h2>
            ${p.big ? renderBig(p.big) : ""}
            <div class="kv-stack">${(p.kvs || [])
              .map((kv) => `<div class="kv"><div class="lbl">${esc(kv.lbl)}</div><p>${esc(kv.p)}</p></div>`)
              .join("")}</div>
            ${p.quote ? `<p class="quote">${esc(p.quote)}</p>` : ""}
          </div>
          ${p.figs?.[0] ? figureHTML(p.figs[0]) : ""}
        </div>`,
      });

      for (const beat of c.beats) {
        const phase = beatPhase(beat.title);
        const bodyParas = (beat.paras || [])
          .filter((x) => x && !x.startsWith("Источник:"))
          .map((x) => `<p>${esc(x)}</p>`)
          .join("");
        const tiles = beat.tiles?.length
          ? `<div class="tile-grid">${beat.tiles
              .map((tile) => `<article><h4>${esc(tile.h)}</h4><p>${esc(tile.p)}</p></article>`)
              .join("")}</div>`
          : "";
        const bets = beat.bets?.length
          ? `<div class="bet-grid">${beat.bets
              .map((b) => {
                const kn = String(b.kn || "");
                const knMatch = kn.match(/^(Поймём, если|We'll know if)\s*(.*)$/i);
                const knLabel = knMatch ? knMatch[1] : "";
                const knBody = knMatch ? knMatch[2] : kn;
                return `<article><div class="lbl">${esc(b.lbl)}</div><div class="st">${esc(b.st)}</div><div class="kn">${knLabel ? `<b>${esc(knLabel)}</b> ` : ""}${esc(knBody)}</div></article>`;
              })
              .join("")}</div>`
          : "";
        const trade = beat.trade?.length
          ? `<table class="trade"><thead><tr><th>${esc(t("chose"))}</th><th>${esc(t("dropped"))}</th><th>${esc(t("why"))}</th></tr></thead><tbody>${beat.trade
              .map((r) => `<tr><td>${esc(r.a)}</td><td>${esc(r.b)}</td><td>${esc(r.c)}</td></tr>`)
              .join("")}</tbody></table>`
          : "";
        const cards = cardsHTML(beat.cards);
        const timeline = beat.timeline?.length
          ? `<table class="tl"><tbody>${beat.timeline
              .map((r) => `<tr><td>${esc(r.when)}</td><td>${esc(r.what)}</td></tr>`)
              .join("")}</tbody></table>`
          : "";
        const now = beat.now
          ? `<div class="now-box"><span class="lbl">${esc(t("now"))}</span>${esc(beat.now)}</div>`
          : "";
        const hasVisual = beat.figs?.length;
        const split = hasVisual && !beat.trade?.length && !beat.timeline?.length && (beat.tiles?.length || beat.bets?.length || bodyParas);

        out.push({
          section: sid,
          html: `<div class="slide__inner${split ? " slide__inner--split" : ""}">
            <div>
              <p class="eyebrow">${esc(phaseLabel(phase))}</p>
              <h2>${esc(beat.title)}</h2>
              ${bodyParas}
              ${tiles}
              ${bets}
              ${trade}
              ${cards}
              ${timeline}
              ${now}
              ${!split && hasVisual ? figuresPair(beat.figs) : ""}
            </div>
            ${split ? figuresPair(beat.figs) : ""}
          </div>`,
        });
      }
    }

    out.push({
      section: "hub",
      html: `<div class="slide__inner slide__inner--cover">
        <p class="eyebrow">${esc(t("closeEyebrow"))}</p>
        <h1>${esc(t("closeTitle"))}</h1>
        <div class="cta-row">
          <a class="cta is-primary" href="https://t.me/saymonsayzzz" target="_blank" rel="noopener">Telegram · @saymonsayzzz</a>
          <a class="cta" href="mailto:sem.shev2002@gmail.com">sem.shev2002@gmail.com</a>
          <a class="cta" href="../index.html">${esc(t("closePortfolio"))}</a>
        </div>
      </div>`,
    });

    return out;
  }

  function sectionName(section) {
    if (section === "hub") return t("sectionHub");
    if (section === "kassa") return t("sectionKassa");
    if (section === "challenge") return t("sectionChallenge");
    if (section === "home") return t("sectionHome");
    return section;
  }

  function renderAll() {
    slides = buildSlides(content);
    deckEl.innerHTML = slides
      .map((s, i) => `<section class="slide${i === index ? " is-active" : ""}" data-section="${esc(s.section)}">${s.html}</section>`)
      .join("");
    deckEl.querySelectorAll("[data-go]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToSection(btn.getAttribute("data-go"));
      });
    });
    updateChrome();
  }

  function updateChrome() {
    const total = slides.length || 1;
    const pct = total <= 1 ? 100 : (index / (total - 1)) * 100;
    progressBar.style.width = `${pct}%`;
    slideCount.textContent = `${index + 1} / ${total}`;
    const section = slides[index]?.section || "hub";
    sectionPill.textContent = sectionName(section);
    jumpButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.jump === section);
    });
    langSwitch.dataset.lang = lang;
    langSwitch.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (UI[lang][key] != null) el.textContent = UI[lang][key];
    });
    document.documentElement.lang = lang;
  }

  function show(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    deckEl.querySelectorAll(".slide").forEach((slide, n) => {
      slide.classList.toggle("is-active", n === index);
    });
    updateChrome();
  }

  function next() {
    show(index + 1);
  }
  function prev() {
    show(index - 1);
  }

  function jumpToSection(section) {
    const i = slides.findIndex((s) => s.section === section);
    if (i >= 0) show(i);
  }

  function applyLang(nextLang) {
    const section = slides[index]?.section || "hub";
    const localIdx = slides.slice(0, index + 1).filter((s) => s.section === section).length - 1;
    lang = nextLang;
    localStorage.setItem("portfolio-lang", lang);
    renderAll();
    const start = slides.findIndex((s) => s.section === section);
    const sameSection = slides.map((s, i) => ({ s, i })).filter(({ s }) => s.section === section);
    const target = sameSection[Math.min(localIdx, sameSection.length - 1)]?.i ?? start;
    show(target >= 0 ? target : 0);
  }

  document.getElementById("nextBtn").addEventListener("click", next);
  document.getElementById("prevBtn").addEventListener("click", prev);

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => jumpToSection(btn.dataset.jump));
  });

  langSwitch.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      jumpToSection("hub");
    } else if (e.key === "1") {
      jumpToSection("kassa");
    } else if (e.key === "2") {
      jumpToSection("challenge");
    } else if (e.key === "3") {
      jumpToSection("home");
    } else if (e.key === "0") {
      jumpToSection("hub");
    } else if (e.key === "f" || e.key === "F") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  deckEl.addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    const rect = deckEl.getBoundingClientRect();
    if (e.clientX - rect.left > rect.width * 0.55) next();
    else prev();
  });

  let touchX = null;
  deckEl.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  deckEl.addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
      touchX = null;
    },
    { passive: true }
  );

  fetch("content.json")
    .then((r) => r.json())
    .then((data) => {
      content = data;
      renderAll();
      show(0);
      deckEl.focus();
    })
    .catch((err) => {
      deckEl.innerHTML = `<section class="slide is-active"><div class="slide__inner"><h1>Failed to load content.json</h1><p>${esc(err.message)}</p></div></section>`;
    });
})();
