(() => {
  const I18N = {
    ru: {
      brand: "Семён Шевченко",
      deckLabel: "Interview decks ’26",
      jumpCover: "Старт",
      jumpKassa: "Касса",
      jumpChallenge: "Challenge",
      jumpPartner: "Partner",
      coverEyebrow: "Product design · interview",
      coverTitle: "Три кейса. Одна линия мысли: где пользователь застревает — и что с этим сделать",
      coverLead: "Касса · Daily challenge · Partner Home. Problem → insight → solution → metrics.",
      coverRole: "Product Designer · 5+ лет · fintech / payments / complex web",
      coverHint: "← → или клик · F для fullscreen",
      agendaEyebrow: "План",
      agendaTitle: "Порядок на 15–20 минут",
      agenda1t: "Касса",
      agenda1d: "Trust до депозита · live · конверсия FTD",
      agenda2t: "Daily challenge",
      agenda2d: "Streak + claim · в разработке · цели retention",
      agenda3t: "Partner Home",
      agenda3d: "Сегментация новичок / активный · +25% FTD",
      labelRole: "Роль",
      labelTimeline: "Срок",
      "k.title": "Сначала показать, как вывести. Потом просить внести",
      "k.lead": "Редизайн кассы: вывод и история с первого экрана, депозит через метод → сумма.",
      "k.role": "Product Designer · end to end",
      "k.timeline": "Live с июня 2026 · 2 бренда",
      "k.challengeEyebrow": "Проблема",
      "k.challengeTitle": "3 из 4 новичков не вносили первый депозит в месяц регистрации",
      "k.challengeBody":
        "Старая модалка показывала только пополнение. Вывод и история жили отдельно. 58% открывших кассу уходили, не дойдя до формы.",
      "k.quote": "«Я вижу, куда положить деньги, но не вижу, как их забрать. Так выглядят скамы»",
      "k.insightEyebrow": "Инсайт",
      "k.insightTitle": "Доверие нужно показать раньше, чем просить деньги",
      "k.insightBody":
        "Гипотеза 1: вывод и история на первом экране → рост FTD на том же трафике. Гипотеза 2: метод до суммы → меньше срывов на оплате.",
      "k.researchNote": "Аналитика drop-off + 12 интервью · 3 гео",
      "k.solutionEyebrow": "Решение",
      "k.solutionTitle": "Три вкладки с первого экрана и порядок «метод → сумма»",
      "k.s1Title": "01 · Вывод и история рядом",
      "k.s1Body": "Deposit / Withdrawals / History видны сразу — не нужно искать «как забрать».",
      "k.s2Title": "02 · Сначала способ, потом сумма",
      "k.s2Body": "Пользователь выбирает метод до суммы, без тупика в лимитах.",
      "k.s3Title": "03 · Бонусы без шума",
      "k.s3Body": "Акции остаются в сценарии, но не перекрывают доверие.",
      "k.resultsEyebrow": "Результаты",
      "k.resultsTitle": "Конверсия в первый депозит на двух брендах",
      "k.m1": "26,4%",
      "k.m1l": "1-й депозит · бренд 2 (было 25,2% при том же трафике)",
      "k.m2": "25,0%",
      "k.m2l": "1-й депозит · бренд 1 (было 15,5% при меньшем объёме)",
      "k.m3": "≈135",
      "k.m3l": "экранов в макете · desktop + mobile web",
      "c.title": "Награда за сегодня. Повод вернуться завтра",
      "c.lead": "Кешбек → семидневная серия: награда каждый день, claim руками.",
      "c.role": "Product Designer",
      "c.timeline": "В разработке · 2025–2026",
      "c.challengeEyebrow": "Проблема",
      "c.challengeTitle": "Только 9,8% трейдеров торговали 7 дней подряд",
      "c.challengeBody":
        "В среднем трейдер торговал 4,5 дня в месяц. Ежедневный и еженедельный кешбек приходил без связи с действием и не становился привычкой.",
      "c.quote": "Как превратить кешбек, который трейдер и так получает, в повод открыть платформу завтра?",
      "c.insightEyebrow": "Инсайт",
      "c.insightTitle": "Серия и внутренняя валюта важнее пассивного кешбека",
      "c.insightBody":
        "В основе — streak и монеты. Кешбек идёт дополнением: «забрал монетки, а ещё кешбек». Награду нужно забирать самому.",
      "c.researchBody":
        "Discovery: строгий / игровой / минимальный. Кешбек не может быть главной наградой — он не растёт день ото дня.",
      "c.solutionEyebrow": "Решение",
      "c.solutionTitle": "Семидневная серия с обязательным claim",
      "c.s1Title": "01 · Карточка дня",
      "c.s1Body": "Процент, серия, таймер и прогресс — статус за секунду.",
      "c.s2Title": "02 · Claim руками",
      "c.s2Body": "Серия связана с действием, а не с пушем.",
      "c.s3Title": "03 · Состояния статусов",
      "c.s3Body": "С кешбеком и без — без пустых обещаний.",
      "c.resultsEyebrow": "Цели",
      "c.resultsTitle": "Сдвиги, которые должна дать механика",
      "c.resultsNote": "Не live — база октября 2025 и целевые метрики.",
      "c.m1": "9,8%→13%",
      "c.m1l": "торгуют 7 дней подряд",
      "c.m2": "54,3%→60%",
      "c.m2l": "торгуют хотя бы 2 дня подряд",
      "c.m3": "4,5→5,5",
      "c.m3l": "торговых дней в месяц на трейдера",
      "p.title": "Новичку — первый шаг. Партнёру — его цифры",
      "p.lead": "Home кабинета: сегментация по FTD — шаги и калькулятор vs ключевые метрики.",
      "p.role": "Product Designer",
      "p.timeline": "Live с апреля 2026",
      "p.challengeEyebrow": "Проблема",
      "p.challengeTitle": "4 из 5 новых партнёров за 60 дней не приводили ни одного депозитора",
      "p.challengeBody":
        "Старая главная отдавала первый экран баннеру и четырём одинаковым офферам. Статистика была ниже. Новичок писал менеджеру.",
      "p.quote":
        "Как дать новичку понятный первый шаг и реалистичный доход, а партнёру с трафиком — его цифры — на одной странице?",
      "p.insightEyebrow": "Инсайт",
      "p.insightTitle": "Новичку — «что делать». Опытному — «как идут дела»",
      "p.insightBody":
        "Каталог офферов не отвечает ни на один из этих вопросов в момент входа. Страница должна перестраиваться по сегменту.",
      "p.researchNote": "Каждое 4-е обращение новичка · 8 интервью со стримерами",
      "p.solutionEyebrow": "Решение",
      "p.solutionTitle": "Сегментация Home по FTD и понятный путь новичка",
      "p.s1Title": "01 · Шаги для новичков",
      "p.s1Body": "Пока FTD < 5, сверху — что делать дальше и калькулятор дохода.",
      "p.s2Title": "02 · Метрики для активных",
      "p.s2Body": "Партнёры с трафиком сразу видят ключевые цифры.",
      "p.s3Title": "03 · Меньше тикетов",
      "p.s3Body": "Ожидания и следующий шаг на Home снижают «белое пятно».",
      "p.resultsEyebrow": "Результаты",
      "p.resultsTitle": "Больше первых FTD при том же качестве старта",
      "p.m1": "109",
      "p.m1l": "партнёров с 1-м FTD / мес (было 87: +25%)",
      "p.m2": "56%",
      "p.m2l": "новичков копируют ссылку за 2 недели — как раньше, при потоке ×2,5",
      "p.m3": "−22%",
      "p.m3l": "обращения «что делать?» / «почему $0» (цель −30%)",
      closeEyebrow: "Спасибо",
      closeTitle: "Готов разобрать любой кейс глубже — или открыть портфолио целиком",
      closePortfolio: "Портфолио →",
    },
    en: {
      brand: "Semyon Shevchenko",
      deckLabel: "Interview decks ’26",
      jumpCover: "Start",
      jumpKassa: "Cashier",
      jumpChallenge: "Challenge",
      jumpPartner: "Partner",
      coverEyebrow: "Product design · interview",
      coverTitle: "Three cases. One through-line: where users get stuck — and what to do about it",
      coverLead: "Cashier · Daily challenge · Partner Home. Problem → insight → solution → metrics.",
      coverRole: "Product Designer · 5+ years · fintech / payments / complex web",
      coverHint: "← → or click · F for fullscreen",
      agendaEyebrow: "Agenda",
      agendaTitle: "A 15–20 minute arc",
      agenda1t: "Cashier",
      agenda1d: "Trust before deposit · live · FTD conversion",
      agenda2t: "Daily challenge",
      agenda2d: "Streak + claim · in development · retention targets",
      agenda3t: "Partner Home",
      agenda3d: "Newcomer / active segmentation · +25% FTD",
      labelRole: "Role",
      labelTimeline: "Timeline",
      "k.title": "Show how to withdraw first. Then ask to deposit",
      "k.lead": "Cashier redesign: withdrawal and history on screen one, deposit via method → amount.",
      "k.role": "Product Designer · end to end",
      "k.timeline": "Live since June 2026 · 2 brands",
      "k.challengeEyebrow": "Challenge",
      "k.challengeTitle": "3 of 4 newcomers didn’t make a first deposit in the signup month",
      "k.challengeBody":
        "The old modal only showed top-up. Withdrawal and history lived elsewhere. 58% who opened the cashier left before the form.",
      "k.quote": "“I can see where to put money, but not how to take it out. That’s how scams look.”",
      "k.insightEyebrow": "Insight",
      "k.insightTitle": "Trust has to appear before you ask for money",
      "k.insightBody":
        "Hypothesis 1: withdrawal + history on the first screen → higher FTD on the same traffic. Hypothesis 2: method before amount → less drop-off at payment.",
      "k.researchNote": "Drop-off analytics + 12 interviews · 3 geos",
      "k.solutionEyebrow": "Solution",
      "k.solutionTitle": "Three tabs from the first screen and a method → amount order",
      "k.s1Title": "01 · Withdrawal and history nearby",
      "k.s1Body": "Deposit / Withdrawals / History visible immediately.",
      "k.s2Title": "02 · Method first, amount second",
      "k.s2Body": "Pick a method before amount — avoid dead-end limits.",
      "k.s3Title": "03 · Bonuses without noise",
      "k.s3Body": "Promos stay in the flow without covering trust.",
      "k.resultsEyebrow": "Results",
      "k.resultsTitle": "First-deposit conversion across two brands",
      "k.m1": "26.4%",
      "k.m1l": "1st deposit · brand 2 (was 25.2% on the same traffic)",
      "k.m2": "25.0%",
      "k.m2l": "1st deposit · brand 1 (was 15.5% with lower volume)",
      "k.m3": "~135",
      "k.m3l": "screens in the layout · desktop + mobile web",
      "c.title": "A reward for today. A reason to return tomorrow",
      "c.lead": "Cashback → a seven-day streak: a reward each day, claimed by hand.",
      "c.role": "Product Designer",
      "c.timeline": "In development · 2025–2026",
      "c.challengeEyebrow": "Challenge",
      "c.challengeTitle": "Only 9.8% of traders traded 7 days in a row",
      "c.challengeBody":
        "Average trader traded 4.5 days a month. Daily and weekly cashback arrived without tying to an action, so it never became a habit.",
      "c.quote": "How do we turn cashback traders already get into a reason to open the platform tomorrow?",
      "c.insightEyebrow": "Insight",
      "c.insightTitle": "Streak and in-app currency beat passive cashback",
      "c.insightBody":
        "The core is the streak and coins. Cashback is additive: “claimed coins — and cashback too.” Rewards must be claimed manually.",
      "c.researchBody":
        "Discovery: strict / playful / minimal. Cashback can’t be the main reward — it doesn’t grow day by day.",
      "c.solutionEyebrow": "Solution",
      "c.solutionTitle": "A seven-day streak with a required claim",
      "c.s1Title": "01 · Day card",
      "c.s1Body": "Rate, streak, timer, and progress — status in a second.",
      "c.s2Title": "02 · Manual claim",
      "c.s2Body": "The streak ties to action, not a push.",
      "c.s3Title": "03 · Status states",
      "c.s3Body": "With and without cashback — no empty promises.",
      "c.resultsEyebrow": "Targets",
      "c.resultsTitle": "Shifts the mechanic should deliver",
      "c.resultsNote": "Not live yet — Oct 2025 baseline and target metrics.",
      "c.m1": "9.8%→13%",
      "c.m1l": "trade 7 days in a row",
      "c.m2": "54.3%→60%",
      "c.m2l": "trade at least 2 days in a row",
      "c.m3": "4.5→5.5",
      "c.m3l": "trading days per month per trader",
      "p.title": "A first step for newcomers. Numbers for partners",
      "p.lead": "Partner Home: FTD segmentation — steps + calculator vs key metrics.",
      "p.role": "Product Designer",
      "p.timeline": "Live since April 2026",
      "p.challengeEyebrow": "Challenge",
      "p.challengeTitle": "4 of 5 new partners brought zero depositors in 60 days",
      "p.challengeBody":
        "The old Home gave the first screen to a banner and four identical offers. Stats sat below. Newcomers messaged a manager.",
      "p.quote":
        "How do we give newcomers a clear first step and realistic earnings — and active partners their numbers — on one page?",
      "p.insightEyebrow": "Insight",
      "p.insightTitle": "Newcomers need “what to do.” Actives need “how am I doing?”",
      "p.insightBody":
        "An offer catalog answers neither at entry. The page has to reassemble by partner segment.",
      "p.researchNote": "Every 4th newcomer ticket · 8 streamer interviews",
      "p.solutionEyebrow": "Solution",
      "p.solutionTitle": "Home segmented by FTD with a clear newcomer path",
      "p.s1Title": "01 · Steps for newcomers",
      "p.s1Body": "While FTD < 5, top shows next actions and an earnings calculator.",
      "p.s2Title": "02 · Metrics for actives",
      "p.s2Body": "Partners with traffic see key numbers immediately.",
      "p.s3Title": "03 · Fewer tickets",
      "p.s3Body": "Expectations and next steps on Home reduce the blank spot.",
      "p.resultsEyebrow": "Results",
      "p.resultsTitle": "More first FTDs without losing starter quality",
      "p.m1": "109",
      "p.m1l": "partners with a 1st FTD / month (was 87: +25%)",
      "p.m2": "56%",
      "p.m2l": "newcomers copy the link in 2 weeks — same rate at 2.5× inflow",
      "p.m3": "−22%",
      "p.m3l": "“what next?” / “why $0” tickets (target −30%)",
      closeEyebrow: "Thanks",
      closeTitle: "Happy to go deeper on any case — or open the full portfolio",
      closePortfolio: "Portfolio →",
    },
  };

  const slides = [...document.querySelectorAll(".slide")];
  const progressBar = document.getElementById("progressBar");
  const slideCount = document.getElementById("slideCount");
  const langSwitch = document.querySelector(".lang-switch");
  const jumpButtons = [...document.querySelectorAll("[data-jump]")];
  let index = 0;
  let lang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "ru";

  function applyI18n() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });
    langSwitch.dataset.lang = lang;
    langSwitch.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
  }

  function sectionForIndex(i) {
    return slides[i]?.dataset.section || "cover";
  }

  function updateJump() {
    const section = sectionForIndex(index);
    jumpButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.jump === section);
    });
  }

  function show(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((slide, n) => slide.classList.toggle("is-active", n === index));
    const pct = slides.length <= 1 ? 100 : (index / (slides.length - 1)) * 100;
    progressBar.style.width = `${pct}%`;
    slideCount.textContent = `${index + 1} / ${slides.length}`;
    updateJump();
  }

  function next() {
    show(index + 1);
  }

  function prev() {
    show(index - 1);
  }

  document.getElementById("nextBtn").addEventListener("click", next);
  document.getElementById("prevBtn").addEventListener("click", prev);

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      e.preventDefault();
      show(0);
    } else if (e.key === "End") {
      e.preventDefault();
      show(slides.length - 1);
    } else if (e.key === "f" || e.key === "F") {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  document.getElementById("deck").addEventListener("click", (e) => {
    if (e.target.closest("a, button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left > rect.width * 0.55) next();
    else prev();
  });

  let touchX = null;
  document.getElementById("deck").addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  document.getElementById("deck").addEventListener(
    "touchend",
    (e) => {
      if (touchX == null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
      touchX = null;
    },
    { passive: true }
  );

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.jump;
      const i = slides.findIndex((s) => s.dataset.section === target);
      if (i >= 0) show(i);
    });
  });

  langSwitch.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang;
      localStorage.setItem("portfolio-lang", lang);
      applyI18n();
    });
  });

  applyI18n();
  show(0);
  document.getElementById("deck").focus();
})();
