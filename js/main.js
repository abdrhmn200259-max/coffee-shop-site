(() => {
  "use strict";

  /* ===================== i18n dictionary ===================== */
  const translations = {
    ar: {
      "a11y.skip": "تخطَّ إلى المحتوى",
      "brand.ar": "ركوة",
      "brand.en": "Rakwa",
      "nav.story": "قصتنا",
      "nav.menu": "القائمة",
      "nav.why": "لماذا نحن",
      "nav.reviews": "آراؤكم",
      "nav.visit": "زورونا",
      "nav.order": "اطلب الآن",

      "hero.eyebrow": "تحميص أسبوعي · قهوة مختصة",
      "hero.title": "قهوة تُحكى، مو بس تُشرب",
      "hero.lead": "من حبة مختارة بعناية إلى فنجان يفوح بالدفء — نحمّص، نطحن، ونقدّم قهوتنا بحب في كل خطوة.",
      "hero.ctaOrder": "اطلب الآن",
      "hero.ctaMenu": "شاهد القائمة",
      "hero.statYear": "تأسّست",
      "hero.statBeans": "حبوب مختصة",
      "hero.statRating": "تقييم زوارنا",

      "story.eyebrow": "منذ 2018",
      "story.title": "حكايتنا",
      "story.p1": "بدأنا بركوة نحاسية واحدة وحلم بسيط: أن نصنع مكانًا يشبه بيت جدّتي — رائحة قهوة تفوح من بعيد، وكراسي تدعوك للجلوس، وناس يتذكّرون اسمك من أول زيارة.",
      "story.p2": "اليوم، \"ركوة\" هو ذاك المكان. نختار حبوبنا بعناية من مزارع صغيرة، نحمّصها أسبوعيًا على دفعات محدودة، ونقدّمها بأيدٍ ماهرة لا تستعجل الفنجان.",
      "story.cta": "تصفّح قائمتنا ←",

      "menu.eyebrow": "بحب، فنجانًا فنجان",
      "menu.title": "قائمتنا",
      "menu.cat.espresso": "إسبريسو",
      "menu.cat.brew": "تقطير يدوي",
      "menu.cat.cold": "مشروبات باردة",
      "menu.cat.sweets": "حلا ومعجنات",
      "menu.espresso.1.name": "إسبريسو",
      "menu.espresso.2.name": "لاتيه",
      "menu.espresso.3.name": "كابتشينو",
      "menu.espresso.4.name": "قهوة عربية أصيلة",
      "menu.brew.1.name": "V60",
      "menu.brew.2.name": "فرنش برس",
      "menu.brew.3.name": "كولد دريب — 12 ساعة",
      "menu.cold.1.name": "آيس لاتيه",
      "menu.cold.2.name": "كولد برو",
      "menu.cold.3.name": "موكا مثلجة",
      "menu.sweets.1.name": "كنافة بالقهوة",
      "menu.sweets.2.name": "كرواسون زبدة",
      "menu.sweets.3.name": "تشيز كيك بسكويت اللوتس",
      "menu.currency": "جميع الأسعار بالدينار الكويتي",

      "why.eyebrow": "تفاصيل نهتم بها",
      "why.title": "لماذا \"ركوة\"؟",
      "why.1.title": "تحميص أسبوعي طازج",
      "why.1.text": "دفعات صغيرة، محمّصة كل أسبوع، لضمان نكهة تفوح بالحياة في كل رشفة.",
      "why.2.title": "أجواء تشبه البيت",
      "why.2.text": "إضاءة دافئة، كراسي مريحة، وركن قراءة يدعوك للبقاء أطول قليلاً.",
      "why.3.title": "صُنع بأيدٍ ماهرة",
      "why.3.text": "باريستا شغوفون لا يستعجلون الفنجان، لأن التفاصيل هي ما تصنع الفرق.",
      "why.4.title": "مساحة تجمعكم",
      "why.4.text": "طاولات للعمل، وأخرى للسمر — مكان مصمم ليلائم لحظتك أيًّا كانت.",

      "reviews.eyebrow": "من قالوا فينا كلمة",
      "reviews.title": "آراء زوارنا",
      "reviews.1.text": "أول مكان أحس فيه إن القهوة \"معمولة لي\" مو بس مقدَّمة. الرائحة من الباب توخذك لبيت ثاني.",
      "reviews.1.name": "— نورة العتيبي",
      "reviews.2.text": "القهوة العربية عندهم تحفة، والباريستا يشرحون كل تفصيلة بشغف حقيقي. مكاني الأسبوعي بلا منازع.",
      "reviews.2.name": "— سلطان الحربي",
      "reviews.3.text": "جوّهم دافئ فعلاً، مو بس بالديكور. أشتغل هناك كل خميس واستانسون خدمتهم كل مرة.",
      "reviews.3.name": "— لمى القحطاني",

      "visit.eyebrow": "نستناكم",
      "visit.title": "زورونا اليوم",
      "visit.lead": "فنجانك جاهز — تعال بنفسك أو اطلب أونلاين ونوصّلك دفء ركوة أينما كنت.",
      "visit.address": "شارع التحلية، حي السليمانية، الرياض",
      "visit.hours": 'يوميًا: <span class="ltr">7ص</span> – <span class="ltr">11م</span>',
      "visit.form.title": "راسلونا",
      "visit.form.name": "الاسم",
      "visit.form.phone": "رقم الجوال",
      "visit.form.msg": "رسالتك",
      "visit.form.submit": "إرسال",
      "visit.form.note": "هذا نموذج تجريبي — وصّليه بخدمة بريد أو واتساب فعلية قبل الإطلاق.",

      "footer.tagline": "قهوة بطعم البيت",
      "footer.rights": "© جميع الحقوق محفوظة — ركوة"
    },

    en: {
      "a11y.skip": "Skip to content",
      "brand.ar": "ركوة",
      "brand.en": "Rakwa",
      "nav.story": "Our Story",
      "nav.menu": "Menu",
      "nav.why": "Why Us",
      "nav.reviews": "Reviews",
      "nav.visit": "Visit Us",
      "nav.order": "Order Now",

      "hero.eyebrow": "Weekly roasted · Specialty coffee",
      "hero.title": "Coffee worth slowing down for",
      "hero.lead": "From a carefully chosen bean to a cup that radiates warmth — we roast, grind, and pour with love, one cup at a time.",
      "hero.ctaOrder": "Order Now",
      "hero.ctaMenu": "View Menu",
      "hero.statYear": "Founded",
      "hero.statBeans": "Specialty beans",
      "hero.statRating": "Guest rating",

      "story.eyebrow": "Since 2018",
      "story.title": "Our Story",
      "story.p1": "We started with a single copper pot and a simple dream: a place that feels like grandma's kitchen — coffee scent drifting from the door, chairs that invite you to stay, and people who remember your name after one visit.",
      "story.p2": "Today, Rakwa is that place. We hand-pick our beans from small farms, roast them weekly in limited batches, and serve them by skilled hands that never rush the cup.",
      "story.cta": "Browse our menu →",

      "menu.eyebrow": "One cup at a time, with love",
      "menu.title": "Our Menu",
      "menu.cat.espresso": "Espresso",
      "menu.cat.brew": "Hand Brew",
      "menu.cat.cold": "Cold Drinks",
      "menu.cat.sweets": "Sweets & Pastries",
      "menu.espresso.1.name": "Espresso",
      "menu.espresso.2.name": "Latte",
      "menu.espresso.3.name": "Cappuccino",
      "menu.espresso.4.name": "Authentic Arabic Coffee",
      "menu.brew.1.name": "V60",
      "menu.brew.2.name": "French Press",
      "menu.brew.3.name": "Cold Drip — 12hr",
      "menu.cold.1.name": "Iced Latte",
      "menu.cold.2.name": "Cold Brew",
      "menu.cold.3.name": "Iced Mocha",
      "menu.sweets.1.name": "Coffee Kunafa",
      "menu.sweets.2.name": "Butter Croissant",
      "menu.sweets.3.name": "Lotus Biscoff Cheesecake",
      "menu.currency": "All prices in Kuwaiti Dinar (KWD)",

      "why.eyebrow": "Details we obsess over",
      "why.title": "Why Rakwa?",
      "why.1.title": "Fresh, weekly roasts",
      "why.1.text": "Small batches, roasted every week, so every sip carries a flavor that's alive.",
      "why.2.title": "A warmth that feels like home",
      "why.2.text": "Soft lighting, comfy chairs, and a reading corner that invites you to stay a little longer.",
      "why.3.title": "Handcrafted, never rushed",
      "why.3.text": "Passionate baristas who never rush your cup, because the details make the difference.",
      "why.4.title": "A space made for gathering",
      "why.4.text": "Tables for work, and others for company — a place designed to fit your moment, whatever it is.",

      "reviews.eyebrow": "In their own words",
      "reviews.title": "What guests say",
      "reviews.1.text": "The first place I felt the coffee was 'made for me', not just served. The smell from the door takes you to another home.",
      "reviews.1.name": "— Noura Al-Otaibi",
      "reviews.2.text": "Their Arabic coffee is a masterpiece, and the baristas explain every detail with real passion. My weekly spot, hands down.",
      "reviews.2.name": "— Sultan Al-Harbi",
      "reviews.3.text": "The warmth is real, not just decor. I work from there every Thursday and love their service every single time.",
      "reviews.3.name": "— Lama Al-Qahtani",

      "visit.eyebrow": "We'll be waiting",
      "visit.title": "Visit Us Today",
      "visit.lead": "Your cup is ready — come by yourself or order online and we'll bring Rakwa's warmth to you.",
      "visit.address": "Al Tahlia Street, Al Sulaimaniyah, Riyadh",
      "visit.hours": 'Daily: <span class="ltr">7am</span> – <span class="ltr">11pm</span>',
      "visit.form.title": "Get in Touch",
      "visit.form.name": "Name",
      "visit.form.phone": "Phone Number",
      "visit.form.msg": "Your Message",
      "visit.form.submit": "Send",
      "visit.form.note": "This is a demo form — connect it to a real email or WhatsApp service before launch.",

      "footer.tagline": "Coffee that feels like home",
      "footer.rights": "© All rights reserved — Rakwa"
    }
  };

  const STORAGE_KEY = "rakwa-lang";
  const html = document.documentElement;

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    html.classList.remove("lang-ar", "lang-en");
    html.classList.add(lang === "ar" ? "lang-ar" : "lang-en");

    document.title =
      lang === "ar" ? "ركوة | Rakwa — قهوة بطعم البيت" : "Rakwa | ركوة — Coffee that feels like home";

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    const lang = saved === "ar" || saved === "en" ? saved : "ar";
    applyLanguage(lang);
  }

  const langToggle = document.getElementById("langToggle");
  langToggle?.addEventListener("click", () => {
    const current = html.classList.contains("lang-ar") ? "ar" : "en";
    applyLanguage(current === "ar" ? "en" : "ar");
  });

  initLanguage();

  /* ===================== mobile nav ===================== */
  const burger = document.getElementById("burgerBtn");
  const mainNav = document.getElementById("mainNav");

  burger?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
    })
  );

  /* ===================== menu tabs ===================== */
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-list");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      const cat = tab.getAttribute("data-cat");
      panels.forEach((p) => p.classList.toggle("is-active", p.getAttribute("data-panel") === cat));
    });
  });

  /* ===================== scroll reveal ===================== */
  const revealTargets = document.querySelectorAll(
    ".why-card, .review-card, .story-copy, .story-art, .visit-copy, .visit-form, .section-head"
  );
  revealTargets.forEach((el) => el.setAttribute("data-reveal", ""));

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ===================== back to top ===================== */
  const toTop = document.getElementById("toTop");
  window.addEventListener("scroll", () => {
    toTop?.classList.toggle("is-visible", window.scrollY > 600);
  });
  toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ===================== form (demo, no backend) ===================== */
  const visitForm = document.getElementById("visitForm");
  visitForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const lang = html.classList.contains("lang-ar") ? "ar" : "en";
    alert(
      lang === "ar"
        ? "شكرًا لتواصلكم! هذا نموذج تجريبي بلا ربط فعلي بعد."
        : "Thanks for reaching out! This demo form isn't wired to a backend yet."
    );
    visitForm.reset();
  });

  /* ===================== footer year ===================== */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
