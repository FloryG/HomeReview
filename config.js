var APP_CONFIG = {
  defaultLanguage: "en",
  brand: {
    en: "Gal-Omoragbon Rezidencia",
    hu: "Gal-Omoragbon Rezidencia",
  },
  introImage: {
    src: "assets/netti-and-flori.png",
    alt: "Netti and Flori portrait",
  },
  copy: {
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
      feature1Kicker: "Mobile-first mood",
      feature1Title: "Built for one-handed reviews while walking to the tram.",
      feature2Kicker: "Form wiring later",
      feature2Title: "Dummy content now, real guest testimony when you are ready.",
      formEyebrow: "Future review form",
      formTitle: "Editable questions, one strange score, mandatory GIF energy.",
      formBody:
        "This form is wired for submission. Add your Google Apps Script URL in config.js when the Sheet backend is ready.",
      gifLabel: "GIF is required",
      gifHelp: "MVP plan: paste a GIF URL. Later we can add Google Drive uploads.",
      formButton: "Submit My Highly Reliable Statement",
      formSubmitting: "Consulting the household committee...",
      formSuccess: "Your statement has been filed for future gossip.",
      formError: "Submission failed. The committee is pretending this never happened.",
      originalLabel: "Original language",
      gifSearchPlaceholder: "Search GIFs, or pick one below",
      gifSearchButton: "Search GIFs",
      gifSelected: "Selected GIF",
      gifNoResults: "No GIFs found. The archive demands stronger keywords.",
      gifRequiredError: "Please select one GIF for the official evidence locker.",
      reviewsEyebrow: "Public record",
      reviewsTitle: "Recent guest findings",
      reviewsNote: "Dummy entries for now. Later these can come from Google Sheets every 15 seconds.",
      filterAll: "All tales",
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
      feature1Kicker: "Mobilos hangulat",
      feature1Title: "Egykezes velemenyirasra tervezve, mikozben setalsz a villamoshoz.",
      feature2Kicker: "Urlap kesobb",
      feature2Title: "Most al-adatokkal dolgozunk, az igazi vendeghiszti raer kesobb.",
      formEyebrow: "Jovobeli ertekelo urlap",
      formTitle: "Szerkesztheto kerdesek, egy furcsa pontszam, kotelezo GIF energia.",
      formBody:
        "Az urlap mar bekuldesre van drotozva. A Google Apps Script URL-t majd a config.js-ben add meg.",
      gifLabel: "GIF kotelezo",
      gifHelp: "MVP terv: GIF URL beillesztese. Kesobb johet Google Drive feltoltes.",
      formButton: "Bekuldom teljesen hiteles vallomasomat",
      formSubmitting: "A haztartasi bizottsag konzultal...",
      formSuccess: "A vallomasod rogzult a jovobeli pletykakhoz.",
      formError: "A bekuldes nem sikerult. A bizottsag ugy tesz, mintha ez meg sem tortent volna.",
      originalLabel: "Eredeti nyelv",
      gifSearchPlaceholder: "Keress GIF-et, vagy valassz lent",
      gifSearchButton: "GIF kereses",
      gifSelected: "Kivalasztott GIF",
      gifNoResults: "Nincs talalat. Az archivum erosebb kulcsszavakat kovetel.",
      gifRequiredError: "Valassz egy GIF-et a hivatalos bizonyitektarba.",
      reviewsEyebrow: "Nyilvanos irattar",
      reviewsTitle: "Friss vendegmegallapitasok",
      reviewsNote:
        "Most meg csak mintaertekelesek vannak. Kesobb ezek johetnek Google Sheetsbol 15 masodpercenkent.",
      filterAll: "Minden tortenet",
      timeLabel: "Rogzitve",
    },
  },
  backend: {
    googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbwUsCsbktbkqg3bm78knfh5D2X1jbPSXS8wBIpZIxRqwZGtSWtHUChrQuZvnFx5OBogwQ/exec",
    refreshIntervalMs: 15000,
  },
  gifPicker: {
    provider: "giphy",
    apiKey: "ovnPC70jxf66JtJvDxdDcS1jRmwCQlMo",
    limit: 12,
    rating: "pg-13",
    curated: [
      {
        title: "dramatic filing",
        url: "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",
      },
      {
        title: "excellent snacks",
        url: "https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif",
      },
      {
        title: "party committee",
        url: "https://media.giphy.com/media/xTiTnqUxyWbsAXq7Ju/giphy.gif",
      },
      {
        title: "official approval",
        url: "https://media.giphy.com/media/111eb8Pgt2gTZm/giphy.gif",
      },
      {
        title: "tiny celebration",
        url: "https://media.giphy.com/media/26tOZ42Mg6pbTUPHW/giphy.gif",
      },
      {
        title: "confused but pleased",
        url: "https://media.giphy.com/media/WRQBXSCnEFJIuxktnw/giphy.gif",
      },
    ],
  },
  scoreOptions: [
    {
      value: "1-17",
      label: {
        en: "1-17 suspiciously official vibes",
        hu: "1-17 gyanusan hivatalos vibe",
      },
    },
    {
      value: "0.6-7",
      label: {
        en: "0.6-7 snack aura units",
        hu: "0.6-7 nasi aura egyseg",
      },
    },
    {
      value: "69-420",
      label: {
        en: "69-420 certified chaos points",
        hu: "69-420 hitelesitett kaoszpont",
      },
    },
  ],
  visitTypes: [
    {
      id: "stayed",
      label: {
        en: "Stayed over",
        hu: "Itt aludt",
      },
    },
    {
      id: "fed",
      label: {
        en: "Got fed",
        hu: "Kapott enni",
      },
    },
    {
      id: "drunk",
      label: {
        en: "Got tipsy",
        hu: "Becsuszott par ital",
      },
    },
    {
      id: "chaos",
      label: {
        en: "General chaos",
        hu: "Altalanos kaosz",
      },
    },
  ],
  formQuestions: [
    {
      id: "guest_name",
      type: "text",
      label: {
        en: "Name for the official archive",
        hu: "Nev a hivatalos archivumba",
      },
      placeholder: {
        en: "e.g. The Couch Negotiator",
        hu: "pl. A Kanape-Targyalo",
      },
      required: true,
    },
    {
      id: "visit_type",
      type: "select",
      label: {
        en: "What kind of incident was this?",
        hu: "Milyen jellegu incidens volt ez?",
      },
      optionsFrom: "visitTypes",
      required: true,
    },
    {
      id: "score",
      type: "score",
      label: {
        en: "Choose the official nonsense score",
        hu: "Valaszd ki a hivatalos ertelmetlen pontszamot",
      },
      optionsFrom: "scoreOptions",
      required: true,
    },
    {
      id: "review_text",
      type: "textarea",
      label: {
        en: "Your testimony",
        hu: "A vallomasod",
      },
      placeholder: {
        en: "Tell the committee what happened.",
        hu: "Mondd el a bizottsagnak, mi tortent.",
      },
      translatable: true,
      required: true,
    },
    {
      id: "gif_url",
      type: "gif",
      label: {
        en: "Required GIF evidence",
        hu: "Kotelezo GIF bizonyitek",
      },
      placeholder: {
        en: "https://media.giphy.com/...",
        hu: "https://media.giphy.com/...",
      },
      required: true,
    },
  ],
  dummyReviews: [
    {
      id: "1",
      type: "stayed",
      name: "Nora",
      score: "1-17",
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
      gifUrl: "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",
      time: {
        en: "yesterday at 01:12",
        hu: "tegnap 01:12-kor",
      },
    },
    {
      id: "2",
      type: "fed",
      name: "Bence",
      score: "69-420",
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
      gifUrl: "https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif",
      time: {
        en: "Friday at 22:48",
        hu: "penteken 22:48-kor",
      },
    },
    {
      id: "3",
      type: "drunk",
      name: "Kata",
      score: "0.6-7",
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
      gifUrl: "https://media.giphy.com/media/xTiTnqUxyWbsAXq7Ju/giphy.gif",
      time: {
        en: "Saturday at 00:31",
        hu: "szombaton 00:31-kor",
      },
    },
  ],
};
