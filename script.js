const config = window.APP_CONFIG || APP_CONFIG;

let currentLanguage = config.defaultLanguage;
let currentFilter = "all";
let localReviews = [];
let remoteReviews = [];
let reviews = [...config.dummyReviews];

const reviewList = document.getElementById("review-list");
const filterRow = document.getElementById("filter-row");
const scalePreview = document.getElementById("scale-preview");
const formPreview = document.getElementById("form-preview");
const langButtons = document.querySelectorAll("[data-lang-button]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const brandNodes = document.querySelectorAll("[data-brand]");
const introImage = document.querySelector(".intro__portrait-image");

function textFor(value) {
  if (typeof value === "string") {
    return value;
  }

  return value?.[currentLanguage] || value?.[config.defaultLanguage] || "";
}

function currentCopy() {
  return config.copy[currentLanguage];
}

function getVisitType(typeId) {
  return config.visitTypes.find((type) => type.id === typeId);
}

function getScoreOption(scoreValue) {
  return config.scoreOptions.find((option) => option.value === scoreValue);
}

function mergeReviews() {
  reviews = remoteReviews.length > 0 ? [...localReviews, ...remoteReviews] : [...localReviews, ...config.dummyReviews];
}

function translatePage() {
  const copy = currentCopy();

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (!copy[key]) {
      return;
    }

    node.textContent = copy[key];
  });

  brandNodes.forEach((node) => {
    node.textContent = textFor(config.brand);
  });

  document.title = textFor(config.brand);
  document.documentElement.lang = currentLanguage;

  if (introImage) {
    introImage.src = config.introImage.src;
    introImage.alt = config.introImage.alt;
  }
}

function buildScalePreview() {
  scalePreview.innerHTML = "";

  config.scoreOptions.forEach((option) => {
    const pill = document.createElement("span");
    pill.className = "scale-pill";
    pill.textContent = textFor(option.label);
    scalePreview.appendChild(pill);
  });
}

function createQuestionControl(question) {
  if (question.type === "select") {
    const select = document.createElement("select");
    select.name = question.id;
    select.required = Boolean(question.required);

    config[question.optionsFrom].forEach((option) => {
      const item = document.createElement("option");
      item.value = option.id || option.value;
      item.textContent = textFor(option.label);
      select.appendChild(item);
    });

    return select;
  }

  if (question.type === "score") {
    const group = document.createElement("div");
    group.className = "scale-options";

    config.scoreOptions.forEach((scoreOption, index) => {
      const id = `${question.id}-${scoreOption.value}`;
      const label = document.createElement("label");
      label.className = `scale-option${index === 0 ? " is-selected" : ""}`;
      label.htmlFor = id;

      const input = document.createElement("input");
      input.id = id;
      input.name = question.id;
      input.type = "radio";
      input.value = scoreOption.value;
      input.required = true;
      input.checked = index === 0;

      const text = document.createElement("span");
      text.className = "scale-option__text";
      text.textContent = textFor(scoreOption.label);

      input.addEventListener("change", () => {
        group.querySelectorAll(".scale-option").forEach((node) => {
          node.classList.toggle("is-selected", node.querySelector("input").checked);
        });
      });

      label.append(input, text);
      group.appendChild(label);
    });

    return group;
  }

  if (question.type === "textarea") {
    const textarea = document.createElement("textarea");
    textarea.name = question.id;
    textarea.placeholder = textFor(question.placeholder);
    textarea.rows = 4;
    textarea.required = Boolean(question.required);
    return textarea;
  }

  if (question.type === "gif") {
    return createGifPicker(question);
  }

  const input = document.createElement("input");
  input.name = question.id;
  input.type = question.type;
  input.placeholder = textFor(question.placeholder);
  input.required = Boolean(question.required);
  return input;
}

function createGifPicker(question) {
  const picker = document.createElement("div");
  picker.className = "gif-picker";

  const searchRow = document.createElement("div");
  searchRow.className = "gif-picker__search";

  const search = document.createElement("input");
  search.type = "search";
  search.placeholder = currentCopy().gifSearchPlaceholder;
  search.autocomplete = "off";

  const searchButton = document.createElement("button");
  searchButton.type = "button";
  searchButton.className = "gif-picker__search-button";
  searchButton.textContent = currentCopy().gifSearchButton;

  const hidden = document.createElement("input");
  hidden.type = "hidden";
  hidden.name = question.id;
  hidden.required = Boolean(question.required);

  const selected = document.createElement("div");
  selected.className = "gif-picker__selected";
  selected.hidden = true;

  const selectedLabel = document.createElement("span");
  selectedLabel.className = "gif-picker__selected-label";
  selectedLabel.textContent = currentCopy().gifSelected;

  const selectedImage = document.createElement("img");
  selectedImage.alt = "";

  selected.append(selectedLabel, selectedImage);

  const results = document.createElement("div");
  results.className = "gif-picker__results";

  const setGif = (gif) => {
    hidden.value = gif.url;
    selectedImage.src = gif.url;
    selected.hidden = false;
    results.querySelectorAll(".gif-tile").forEach((tile) => {
      tile.classList.toggle("is-selected", tile.dataset.url === gif.url);
    });
  };

  const renderGifResults = (gifs) => {
    results.innerHTML = "";

    if (gifs.length === 0) {
      const empty = document.createElement("p");
      empty.className = "gif-picker__empty";
      empty.textContent = currentCopy().gifNoResults;
      results.appendChild(empty);
      return;
    }

    gifs.forEach((gif) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "gif-tile";
      tile.dataset.url = gif.url;
      tile.setAttribute("aria-label", gif.title || "GIF");

      const image = document.createElement("img");
      image.src = gif.url;
      image.alt = "";
      image.loading = "lazy";

      tile.appendChild(image);
      tile.addEventListener("click", () => setGif(gif));
      results.appendChild(tile);
    });
  };

  const searchGifs = async () => {
    const query = search.value.trim();
    const gifs = await getGifResults(query);
    renderGifResults(gifs);
  };

  search.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchGifs();
    }
  });
  searchButton.addEventListener("click", searchGifs);

  searchRow.append(search, searchButton);
  picker.append(searchRow, hidden, selected, results);
  renderGifResults(config.gifPicker.curated);

  return picker;
}

async function getGifResults(query) {
  if (!query || !config.gifPicker.apiKey) {
    return filterCuratedGifs(query);
  }

  try {
    const url = new URL("https://api.giphy.com/v1/gifs/search");
    url.searchParams.set("api_key", config.gifPicker.apiKey);
    url.searchParams.set("q", query);
    url.searchParams.set("limit", String(config.gifPicker.limit));
    url.searchParams.set("rating", config.gifPicker.rating);

    const response = await fetch(url.toString());
    const data = await response.json();

    return data.data.map((item) => ({
      title: item.title,
      url: item.images.fixed_height.url,
    }));
  } catch (error) {
    return filterCuratedGifs(query);
  }
}

function filterCuratedGifs(query) {
  const term = query.trim().toLowerCase();

  if (!term) {
    return config.gifPicker.curated;
  }

  return config.gifPicker.curated.filter((gif) => gif.title.toLowerCase().includes(term));
}

function buildFormPreview() {
  formPreview.innerHTML = "";

  const form = document.createElement("form");
  form.className = "review-form";
  form.addEventListener("submit", handleSubmit);

  config.formQuestions.forEach((question) => {
    const field = document.createElement("div");
    field.className = "form-field";

    const label = document.createElement("span");
    label.className = "form-field__label";
    label.textContent = textFor(question.label);

    field.append(label, createQuestionControl(question));

    if (question.id === "gif_url") {
      const help = document.createElement("small");
      help.className = "form-field__help";
      help.textContent = currentCopy().gifHelp;
      field.appendChild(help);
    }

    form.appendChild(field);
  });

  const status = document.createElement("p");
  status.className = "form-status";
  status.setAttribute("aria-live", "polite");
  form.appendChild(status);

  const button = document.createElement("button");
  button.className = "kiosk__button";
  button.type = "submit";
  button.textContent = currentCopy().formButton;
  form.appendChild(button);
  formPreview.appendChild(form);
}

function buildFilterChips() {
  filterRow.innerHTML = "";

  const filters = [
    {
      id: "all",
      label: currentCopy().filterAll,
    },
    ...config.visitTypes,
  ];

  filters.forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${currentFilter === filter.id ? " is-active" : ""}`;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(currentFilter === filter.id));
    button.textContent = typeof filter.label === "string" ? filter.label : textFor(filter.label);
    button.addEventListener("click", () => {
      currentFilter = filter.id;
      transitionRender(renderDynamicSections);
    });

    filterRow.appendChild(button);
  });
}

function createMetaChip(label, value) {
  const chip = document.createElement("span");
  chip.className = "meta-chip";
  chip.textContent = `${label}: ${value}`;
  return chip;
}

function renderReviews() {
  mergeReviews();

  const shownReviews =
    currentFilter === "all"
      ? reviews
      : reviews.filter((review) => review.type === currentFilter);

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
    type.textContent = textFor(review.typeLabel) || textFor(getVisitType(review.type)?.label);

    nameWrap.append(name, type);

    const score = document.createElement("div");
    score.className = "review-card__score";
    score.innerHTML = `<strong>${review.score}</strong><span>${textFor(getScoreOption(review.score)?.label)}</span>`;

    header.append(nameWrap, score);

    const quote = document.createElement("p");
    quote.className = "review-card__quote";
    quote.textContent = textFor(review.quote);

    const meta = document.createElement("div");
    meta.className = "review-card__meta";
    meta.appendChild(createMetaChip(textFor(getVisitType(review.type)?.label), review.score));

    if (review.gifUrl) {
      const gif = document.createElement("img");
      gif.className = "review-card__gif";
      gif.src = review.gifUrl;
      gif.alt = "";
      gif.loading = "lazy";
      card.append(header, quote, gif, meta);
    } else {
      card.append(header, quote, meta);
    }

    const footer = document.createElement("div");
    footer.className = "review-card__footer";

    const badge = document.createElement("span");
    badge.className = "review-card__badge";
    badge.textContent = textFor(review.badge);

    const time = document.createElement("span");
    time.className = "review-card__time";
    time.textContent = `${currentCopy().timeLabel}: ${textFor(review.time)}`;

    footer.append(badge, time);
    card.appendChild(footer);
    reviewList.appendChild(card);
  });
}

function getFormValue(form, name) {
  const data = new FormData(form);
  return String(data.get(name) || "").trim();
}

function createReviewFromForm(form) {
  const id = `local-${Date.now()}`;
  const visitType = getFormValue(form, "visit_type");
  const score = getFormValue(form, "score");
  const reviewText = getFormValue(form, "review_text");

  return {
    id,
    type: visitType,
    name: getFormValue(form, "guest_name") || "Anonymous House Witness",
    score,
    badge: {
      en: "Freshly Filed",
      hu: "Frissen Rogzitve",
    },
    typeLabel: getVisitType(visitType)?.label || {
      en: "General household testimony",
      hu: "Altalanos haztartasi vallomas",
    },
    quote: {
      en: currentLanguage === "en" ? reviewText : reviewText,
      hu: currentLanguage === "hu" ? reviewText : reviewText,
    },
    gifUrl: getFormValue(form, "gif_url"),
    time: {
      en: "just now",
      hu: "most",
    },
  };
}

function payloadFromReview(review, form) {
  return {
    id: review.id,
    source_language: currentLanguage,
    guest_name: review.name,
    visit_type: review.type,
    score: review.score,
    review_text: getFormValue(form, "review_text"),
    gif_url: review.gifUrl,
  };
}

function resetFormVisualState(form) {
  form.querySelectorAll(".gif-picker__selected").forEach((selected) => {
    selected.hidden = true;
  });
  form.querySelectorAll(".gif-tile").forEach((tile) => {
    tile.classList.remove("is-selected");
  });
  form.querySelectorAll(".scale-options").forEach((group) => {
    const options = group.querySelectorAll(".scale-option");
    options.forEach((option, index) => {
      option.classList.toggle("is-selected", index === 0);
    });
  });
}

function fetchReviewsJsonp() {
  if (!config.backend.googleAppsScriptUrl) {
    return Promise.resolve(null);
  }

  return new Promise((resolve, reject) => {
    const callbackName = `homeYelpReviews${Date.now()}`;
    const script = document.createElement("script");
    const url = new URL(config.backend.googleAppsScriptUrl);

    url.searchParams.set("callback", callbackName);

    window[callbackName] = (data) => {
      delete window[callbackName];
      script.remove();
      resolve(data);
    };

    script.onerror = () => {
      delete window[callbackName];
      script.remove();
      reject(new Error("Could not load reviews"));
    };

    script.src = url.toString();
    document.body.appendChild(script);
  });
}

function formatRemoteTime(value) {
  if (!value) {
    return {
      en: "recently",
      hu: "nemreg",
    };
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return {
      en: String(value),
      hu: String(value),
    };
  }

  return {
    en: date.toLocaleString("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
    hu: date.toLocaleString("hu-HU", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  };
}

function rowToReview(row) {
  const visitType = String(row.visit_type || "chaos");
  const score = String(row.score || config.scoreOptions[0].value);

  return {
    id: String(row.id || crypto.randomUUID()),
    type: visitType,
    name: String(row.guest_name || "Anonymous House Witness"),
    score,
    badge: {
      en: "Sheet Certified",
      hu: "Sheet Altal Hitelesitve",
    },
    typeLabel: getVisitType(visitType)?.label || {
      en: "General household testimony",
      hu: "Altalanos haztartasi vallomas",
    },
    quote: {
      en: String(row.review_en || row.review_original || ""),
      hu: String(row.review_hu || row.review_original || ""),
    },
    gifUrl: String(row.gif_url || ""),
    time: formatRemoteTime(row.created_at),
  };
}

async function refreshReviewsFromBackend() {
  try {
    const data = await fetchReviewsJsonp();

    if (!data?.reviews) {
      return;
    }

    remoteReviews = data.reviews.map(rowToReview);
    localReviews = localReviews.filter(
      (localReview) => !remoteReviews.some((remoteReview) => remoteReview.id === localReview.id),
    );
    renderReviews();
  } catch (error) {
    // Keep the dummy/local wall visible if the backend is not ready yet.
  }
}

async function submitToBackend(payload) {
  if (!config.backend.googleAppsScriptUrl) {
    return;
  }

  const body = new URLSearchParams({
    payload: JSON.stringify(payload),
  });

  await fetch(config.backend.googleAppsScriptUrl, {
    method: "POST",
    mode: "no-cors",
    body,
  });
}

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const status = form.querySelector(".form-status");
  const button = form.querySelector(".kiosk__button");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  if (!getFormValue(form, "gif_url")) {
    status.textContent = currentCopy().gifRequiredError;
    return;
  }

  const review = createReviewFromForm(form);
  button.disabled = true;
  status.textContent = currentCopy().formSubmitting;

  try {
    await submitToBackend(payloadFromReview(review, form));
    localReviews = [review, ...localReviews];
    currentFilter = "all";
    form.reset();
    resetFormVisualState(form);
    status.textContent = currentCopy().formSuccess;
    transitionRender(() => {
      buildFilterChips();
      renderReviews();
    });
  } catch (error) {
    status.textContent = currentCopy().formError;
  } finally {
    button.disabled = false;
  }
}

function renderDynamicSections() {
  translatePage();
  buildScalePreview();
  buildFormPreview();
  buildFilterChips();
  renderReviews();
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

      transitionRender(renderDynamicSections);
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

renderDynamicSections();
setupLanguageToggle();
setupRevealAnimations();
refreshReviewsFromBackend();

if (config.backend.refreshIntervalMs > 0) {
  window.setInterval(refreshReviewsFromBackend, config.backend.refreshIntervalMs);
}
