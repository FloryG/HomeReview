const copy = {
  en: {
    introWelcome: "Thanks for staying with us.",
    introHint: "Scroll down for the highly official household archive.",
    eyebrow: "A deeply professional archive of household testimony",
    heroTitle: "For guests, dinner survivors, and people who somehow stayed until sunrise.",
    heroLede:
      "Built for the people who slept over, got fed, got a little too comfortable, or briefly became part of family history.",
    heroCta: "Inspect Recent Allegations",
    stageEyebrow: "Future score logic",
    stageTitle: "The rating scales can be delightfully unhinged.",
    stageBody: "Later the form can offer preset joke ranges instead of normal ratings.",
    scale1: "1-17 pillows",
    scale2: "12-39 vibes",
    scale3: "0-5 snack crimes",
    scale4: "3-11 regrets",
    feature1Kicker: "Mobile-first mood",
    feature1Title: "Built for one-handed reviews while walking to the tram.",
    feature2Kicker: "Form wiring later",
    feature2Title: "Dummy content now, real guest testimony when you are ready.",
    kioskEyebrow: "Submission kiosk",
    kioskTitle: "The funny review button can live here later.",
    kioskBody:
      "For now this is a dressed-up placeholder, so we can focus on the look and feel before connecting the real form.",
    kioskButton: "Submit My Highly Reliable Statement",
    reviewsEyebrow: "Public record",
    reviewsTitle: "Recent guest findings",
    reviewsNote: "Dummy entries for now. Later these can come from Google Sheets every 15 seconds.",
    filterAll: "All tales",
    filterStayed: "Stayed over",
    filterFed: "Got fed",
    filterDrunk: "Got tipsy",
    filterChaos: "General chaos",
    scoreSuffix: "/5",
    metaVibe: "Vibe",
    metaFood: "Food",
    metaHospitality: "Hospitality",
    timeLabel: "Filed",
  },
  hu: {
    introWelcome: "Koszi, hogy nalunk voltal.",
    introHint: "Gorgess le a teljesen hivatalos haztartasi archivumhoz.",
    eyebrow: "Melyen professzionalis haztartasi vallomastar",
    heroTitle: "Vendegeknek, vacsora-tuleloknek es azoknak, akik valahogy napfelkelteig maradtak.",
    heroLede:
      "Azoknak, akik itt aludtak, kaptak enni, tul kenyelmesse valtak, vagy rovid idore csaladtortenelemme lettek.",
    heroCta: "Friss vadak megtekintese",
    stageEyebrow: "Jovobeli pontlogika",
    stageTitle: "A pontskalak lehetnek kellemesen teljesen ertelmetlenek.",
    stageBody: "Kesobb az urlap kaphat elore megadott vicces tartomanyokat a sima pontozas helyett.",
    scale1: "1-17 parna",
    scale2: "12-39 vibe",
    scale3: "0-5 nasi-buncselekmeny",
    scale4: "3-11 megbanas",
    feature1Kicker: "Mobilos hangulat",
    feature1Title: "Egykezes velemenyirasra tervezve, mikozben setalsz a villamoshoz.",
    feature2Kicker: "Urlap kesobb",
    feature2Title: "Most al-adatokkal dolgozunk, az igazi vendeghiszti raer kesobb.",
    kioskEyebrow: "Bekuldo pult",
    kioskTitle: "Ide johet kesobb a vicces ertekelo gomb.",
    kioskBody:
      "Most csak egy feloltoztetett helyorzo, hogy elobb a hangulatot es a kinezetet rakjuk ossze, mielott jon az igazi urlap.",
    kioskButton: "Bekuldom teljesen hiteles vallomasomat",
    reviewsEyebrow: "Nyilvanos irattar",
    reviewsTitle: "Friss vendegmegallapitasok",
    reviewsNote:
      "Most meg csak mintaertekelesek vannak. Kesobb ezek johetnek Google Sheetsbol 15 masodpercenkent.",
    filterAll: "Minden tortenet",
    filterStayed: "Itt aludt",
    filterFed: "Kapott enni",
    filterDrunk: "Becsuszott par ital",
    filterChaos: "Altalanos kaosz",
    scoreSuffix: "/5",
    metaVibe: "Hangulat",
    metaFood: "Etel",
    metaHospitality: "Vendeglatas",
    timeLabel: "Rogzitve",
  },
};

const filters = ["all", "stayed", "fed", "drunk", "chaos"];

const reviews = [
  {
    id: "1",
    type: "stayed",
    name: "Nora",
    score: 5,
    vibe: 5,
    food: 4,
    hospitality: 5,
    badge: {
      en: "Verified Blanket User",
      hu: "Hiteles takarohasznalo",
    },
    typeLabel: {
      en: "Stayed over after claiming one drink would be enough",
      hu: "Itt aludt, miutan azt mondta, hogy egy ital boven eleg lesz",
    },
    quote: {
      en: "The couch had the confidence of a boutique hotel and the blanket negotiations were handled with admirable diplomacy.",
      hu: "A kanape olyan onbizalommal mukodott, mint egy butikhotel, a takarotargyalasok pedig meglepoen diplomatikusak voltak.",
    },
    time: {
      en: "yesterday at 01:12",
      hu: "tegnap 01:12-kor",
    },
  },
  {
    id: "2",
    type: "fed",
    name: "Bence",
    score: 4,
    vibe: 5,
    food: 5,
    hospitality: 4,
    badge: {
      en: "Leftovers Witness",
      hu: "Maradektanu",
    },
    typeLabel: {
      en: "Arrived hungry and left spiritually repaired",
      hu: "Ehesen erkezett es lelkileg helyreallitva tavozott",
    },
    quote: {
      en: "I came for dinner, stayed for a second helping, and briefly considered writing a Michelin note about the late-night potatoes.",
      hu: "Vacsorara jottem, maradtam a repetara, es egy pillanatra komolyan fontolgattam, hogy Michelin-jelentest irok az ejjeli krumplirol.",
    },
    time: {
      en: "Friday at 22:48",
      hu: "penteken 22:48-kor",
    },
  },
  {
    id: "3",
    type: "drunk",
    name: "Kata",
    score: 5,
    vibe: 5,
    food: 4,
    hospitality: 5,
    badge: {
      en: "Committee Favorite",
      hu: "Bizottsagi kedvenc",
    },
    typeLabel: {
      en: "Officially over-served by friendship and very normal pours",
      hu: "Hivatalosan a baratsag es a teljesen normalis toltesek itattak tul",
    },
    quote: {
      en: "An elite destination for dramatic toasts, responsible water breaks, and the kind of goodbye that takes forty minutes by the front door.",
      hu: "Kiemelkedo celpont dramai koszontokhoz, felelos vizszunetekhez, es ahhoz a bucsuzashoz, ami negyven percig tart a bejarati ajtoban.",
    },
    time: {
      en: "Saturday at 00:31",
      hu: "szombaton 00:31-kor",
    },
  },
  {
    id: "4",
    type: "chaos",
    name: "Mira",
    score: 4,
    vibe: 5,
    food: 3,
    hospitality: 5,
    badge: {
      en: "Survived The Playlist",
      hu: "Tulelte a lejatszasi listat",
    },
    typeLabel: {
      en: "General chaos participant and accidental closing act",
      hu: "Altalanos kaosz-resztvevo es veletlen zarofellepo",
    },
    quote: {
      en: "Nobody knew the plan, which somehow improved the plan. The hosts created a premium atmosphere of cheerful confusion.",
      hu: "Senki nem tudta, mi a terv, es ettol valahogy jobb lett a terv. A hazigazdak premium minosegu vidam zavart teremtettek.",
    },
    time: {
      en: "last week",
      hu: "mult heten",
    },
  },
  {
    id: "5",
    type: "fed",
    name: "Daniel",
    score: 5,
    vibe: 4,
    food: 5,
    hospitality: 5,
    badge: {
      en: "Plate Cleared",
      hu: "A tanyer kiurult",
    },
    typeLabel: {
      en: "Stopped by for food and stayed for household lore",
      hu: "Enni ugrott be, aztan maradt haztartasi legendakert",
    },
    quote: {
      en: "This place does not merely serve food. It stages emotionally persuasive snacks with a strong aftercare program.",
      hu: "Ez a hely nem egyszeruen etelt ad. Erzelmileg meggyozo snackeket rendez szinpadra, eros utoellatasi programmal.",
    },
    time: {
      en: "Thursday at 19:05",
      hu: "csutortokon 19:05-kor",
    },
  },
  {
    id: "6",
    type: "stayed",
    name: "Zsofi",
    score: 4,
    vibe: 5,
    food: 4,
    hospitality: 5,
    badge: {
      en: "Bathroom Logistics Expert",
      hu: "Furdoszoba-logisztikai szakerto",
    },
    typeLabel: {
      en: "Emergency couch deployment with above-average morning recovery",
      hu: "Veszhelyzeti kanape-bevetes meglepoen jo reggeli regeneracioval",
    },
    quote: {
      en: "Five stars for the rescue mission energy, four stars because the morning coffee made me consider moving in permanently.",
      hu: "Ot csillag a mentesi akcio hangulataert, negy csillag mert a reggeli kave utan komolyan felmerult, hogy bekoltozom.",
    },
    time: {
      en: "Monday at 08:14",
      hu: "heten 08:14-kor",
    },
  },
];

let currentLanguage = "en";
let currentFilter = "all";

const reviewList = document.getElementById("review-list");
const filterRow = document.getElementById("filter-row");
const langButtons = document.querySelectorAll("[data-lang-button]");
const translatableNodes = document.querySelectorAll("[data-i18n]");

function translatePage() {
  const currentCopy = copy[currentLanguage];

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (!currentCopy[key]) {
      return;
    }

    node.textContent = currentCopy[key];
  });

  document.documentElement.lang = currentLanguage;
}

function buildFilterChips() {
  filterRow.innerHTML = "";

  filters.forEach((filterKey) => {
    const button = document.createElement("button");
    const labelKey = {
      all: "filterAll",
      stayed: "filterStayed",
      fed: "filterFed",
      drunk: "filterDrunk",
      chaos: "filterChaos",
    }[filterKey];

    button.type = "button";
    button.className = `filter-chip${currentFilter === filterKey ? " is-active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(currentFilter === filterKey));
    button.textContent = copy[currentLanguage][labelKey];
    button.addEventListener("click", () => {
      currentFilter = filterKey;
      transitionRender(() => {
        buildFilterChips();
        renderReviews();
      });
    });

    filterRow.appendChild(button);
  });
}

function createMetaChip(label, value) {
  const chip = document.createElement("span");
  chip.className = "meta-chip";
  chip.textContent = `${label} ${value}${copy[currentLanguage].scoreSuffix}`;
  return chip;
}

function renderReviews() {
  const shownReviews =
    currentFilter === "all" ? reviews : reviews.filter((review) => review.type === currentFilter);

  reviewList.innerHTML = "";

  shownReviews.forEach((review) => {
    const card = document.createElement("article");
    card.className = "review-card is-entering";

    const header = document.createElement("div");
    header.className = "review-card__header";

    const nameWrap = document.createElement("div");

    const name = document.createElement("div");
    name.className = "review-card__name";
    name.textContent = review.name;

    const type = document.createElement("div");
    type.className = "review-card__type";
    type.textContent = review.typeLabel[currentLanguage];

    nameWrap.append(name, type);

    const score = document.createElement("div");
    score.className = "review-card__score";
    score.innerHTML = `<strong>${review.score}</strong><span>${copy[currentLanguage].scoreSuffix}</span>`;

    header.append(nameWrap, score);

    const quote = document.createElement("p");
    quote.className = "review-card__quote";
    quote.textContent = review.quote[currentLanguage];

    const meta = document.createElement("div");
    meta.className = "review-card__meta";
    meta.append(
      createMetaChip(copy[currentLanguage].metaVibe, review.vibe),
      createMetaChip(copy[currentLanguage].metaFood, review.food),
      createMetaChip(copy[currentLanguage].metaHospitality, review.hospitality),
    );

    const footer = document.createElement("div");
    footer.className = "review-card__footer";

    const badge = document.createElement("span");
    badge.className = "review-card__badge";
    badge.textContent = review.badge[currentLanguage];

    const time = document.createElement("span");
    time.className = "review-card__time";
    time.textContent = `${copy[currentLanguage].timeLabel}: ${review.time[currentLanguage]}`;

    footer.append(badge, time);

    card.append(header, quote, meta, footer);
    reviewList.appendChild(card);
  });
}

function transitionRender(renderFn) {
  if (!document.startViewTransition) {
    renderFn();
    return;
  }

  document.startViewTransition(() => {
    renderFn();
  });
}

function setupLanguageToggle() {
  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextLanguage = button.dataset.langButton;

      if (nextLanguage === currentLanguage) {
        return;
      }

      currentLanguage = nextLanguage;

      langButtons.forEach((item) => {
        item.classList.toggle("is-active", item.dataset.langButton === currentLanguage);
      });

      transitionRender(() => {
        translatePage();
        buildFilterChips();
        renderReviews();
      });
    });
  });
}

function setupRevealAnimations() {
  const revealNodes = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  revealNodes.forEach((node) => observer.observe(node));
}

window.addEventListener("load", () => {
  document.body.classList.add("is-loaded");
});

translatePage();
buildFilterChips();
renderReviews();
setupLanguageToggle();
setupRevealAnimations();
