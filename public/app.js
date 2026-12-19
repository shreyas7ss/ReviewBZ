const state = {
  step: 1,
  rating: 0,
  answers: { likes: [], dish: "" },
  freeText: "",
  tags: [],
  visitType: "unspecified",
  draft: "",
  draftStatus: "idle",
  draftError: "",
  draftRequestId: 0,
  submissionId: null,
  submissionPromise: null,
  submissionError: "",
  restaurant: null,
  entrySource: new URLSearchParams(window.location.search).get("src") || "qr",
  tableNumber: new URLSearchParams(window.location.search).get("table") || ""
};

const app = document.getElementById("app");
const progressFill = document.getElementById("progressFill");
const stepLabel = document.getElementById("stepLabel");
const slug = window.location.pathname.split("/").filter(Boolean).at(-1);

async function init() {
  try {
    const response = await fetch(`/api/restaurants/${slug}`);
    if (!response.ok) throw new Error();
    state.restaurant = await response.json();
  } catch {
    state.restaurant = {
      name: "Biriyani Zone",
      area: "Bengaluru",
      city: "Bengaluru",
      menuItems: ["Hyderabadi Chicken Dum Biryani", "Boneless Chicken Biryani", "Guntur Chicken Biryani (Boneless)", "Mutton Biryani", "Hyderabadi Veg Biryani", "Mushroom Biryani"],
      googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJzdfv8ooRrjsR81GSQWWyZ68"
    };
  }
  document.title = `${state.restaurant.name} | Share your experience`;
  document.getElementById("restaurantName").textContent = state.restaurant.name;
  document.getElementById("brandMark").textContent = state.restaurant.name.split(" ").map((word) => word[0]).join("").slice(0, 2);
  document.getElementById("restaurantLocation").textContent = [state.restaurant.area, state.restaurant.city]
    .filter((value, index, list) => value && list.indexOf(value) === index)
    .join(" · ");
  render();
}

function setStep(step) {
  state.step = step;
  progressFill.style.transform = `scaleX(${step / 4})`;
  stepLabel.textContent = step === 4 ? "Ready" : `Step ${step} of 4`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function render() {
  app.setAttribute("aria-busy", "false");
  if (state.step === 1) renderRating();
  if (state.step === 2) renderQuestions();
  if (state.step === 3) renderDraft();
  if (state.step === 4) renderFinal();
}

function resetDraft() {
  state.draft = "";
  state.draftStatus = "idle";
  state.draftError = "";
  state.draftRequestId += 1;
}

function setRating(rating) {
  state.rating = rating;
  if (rating > 3) {
    state.freeText = "";
    state.tags = [];
    state.answers.dish = "";
  }
  resetDraft();
}

function renderRating() {
  const labels = ["", "Very poor", "Could be better", "Okay", "Good", "Excellent"];
  app.innerHTML = `
    <section class="card card-rating">
      <p class="card-kicker"><span class="kicker-line"></span> Your visit</p>
      <h2>How was your experience?</h2>
      <p class="subtitle">Choose a rating to get started. Your feedback helps the Biriyani Zone team understand your visit.</p>
      <div class="stars" role="radiogroup" aria-label="Overall rating">
        ${[1,2,3,4,5].map((rating) => `
          <button class="star ${state.rating >= rating ? "selected" : ""}" data-rating="${rating}"
            aria-label="${rating} star${rating === 1 ? "" : "s"}" aria-checked="${state.rating === rating}" role="radio"
            tabindex="${state.rating === rating || (!state.rating && rating === 1) ? "0" : "-1"}" type="button">
            ★
          </button>`).join("")}
      </div>
      <p class="rating-label">${state.rating ? labels[state.rating] : ""}</p>
      <div class="actions">
        <button class="btn btn-primary" id="ratingNext" ${state.rating ? "" : "disabled"}>Continue</button>
      </div>
      <p class="skip-link"><a href="${escapeHtml(state.restaurant?.googleReviewUrl || "#")}" id="skipGoogle" target="_blank" rel="noopener noreferrer">Skip and go straight to Google</a></p>
      <p class="card-footnote"><span class="footnote-dot"></span> No sign-in required here. Your review is never posted automatically.</p>
    </section>`;

  app.querySelectorAll(".star").forEach((button) => {
    button.addEventListener("click", () => {
      setRating(Number(button.dataset.rating));
      render();
    });
    button.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      const direction = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
      setRating(Math.min(5, Math.max(1, (state.rating || 1) + direction)));
      render();
      app.querySelector(`[data-rating="${state.rating}"]`)?.focus();
    });
  });
  document.getElementById("ratingNext")?.addEventListener("click", () => setStep(2));
  const skipGoogle = document.getElementById("skipGoogle");
  if (skipGoogle && state.rating > 0 && state.rating <= 3) skipGoogle.remove();
}

function renderQuestions() {
  const aspects = [
    ["food", "Food"],
    ["service", "Service"],
    ["ambience", "Ambience"],
    ["value", "Value for money"],
    ["cleanliness", "Cleanliness"],
    ["wait_time", "Wait time"],
    ["order_accuracy", "Order accuracy"],
    ["packaging", "Packaging / delivery"]
  ];

  app.innerHTML = `
    <section class="card card-question">
      <p class="card-kicker"><span class="kicker-line"></span> Your experience</p>
      <h2>Which parts would you like to mention?</h2>
      <p class="subtitle">Choose any areas you’d like the draft to consider.</p>
      <div class="options-grid">
        ${aspects.map(([value, label]) => `
          <button class="option ${state.answers.likes.includes(value) ? "selected" : ""}"
            data-like="${value}" type="button" aria-pressed="${state.answers.likes.includes(value)}">${label}</button>
        `).join("")}
      </div>
      ${state.rating <= 3 ? `
        <div class="question">
          <label class="question-label" for="dish">What did you order? <span>Optional</span></label>
          <input id="dish" type="text" maxlength="120" value="${escapeHtml(state.answers.dish)}" placeholder="Dish or item name" />
        </div>
        <div class="question">
          <label class="question-label" for="freeText">What could have been better? <span>Optional</span></label>
          <textarea id="freeText" rows="3" placeholder="Share only what you’re comfortable sharing">${escapeHtml(state.freeText)}</textarea>
        </div>
        <div class="question">
          <span class="question-label">Choose any that apply <span>Optional</span></span>
          <div class="options-grid">
            ${["Slow service", "Taste", "Hygiene", "Price", "Staff behaviour", "Wait time", "Wrong order", "Other"].map((tag) =>
              `<button class="option ${state.tags.includes(tag) ? "selected" : ""}" data-tag="${tag}" type="button" aria-pressed="${state.tags.includes(tag)}">${tag}</button>`
            ).join("")}
          </div>
        </div>` : ""}
      <div class="actions">
        <button class="btn btn-ghost" id="backToRating">Back</button>
        <button class="btn btn-primary" id="questionsNext">Continue</button>
      </div>
    </section>`;

  app.querySelectorAll("[data-like]").forEach((button) => {
    button.addEventListener("click", () => {
      const aspect = button.dataset.like;
      state.answers.likes = state.answers.likes.includes(aspect)
        ? state.answers.likes.filter((item) => item !== aspect)
        : [...state.answers.likes, aspect];
      resetDraft();
      render();
    });
  });
  app.querySelectorAll("[data-tag]").forEach((button) => {
    button.addEventListener("click", () => {
      const tag = button.dataset.tag;
      state.tags = state.tags.includes(tag) ? state.tags.filter((item) => item !== tag) : [...state.tags, tag];
      resetDraft();
      render();
    });
  });
  const freeText = document.getElementById("freeText");
  document.getElementById("dish")?.addEventListener("input", (event) => {
    state.answers.dish = event.currentTarget.value;
    resetDraft();
  });
  freeText?.addEventListener("input", () => {
    state.freeText = freeText.value;
    resetDraft();
  });
  document.getElementById("backToRating").addEventListener("click", () => setStep(1));
  document.getElementById("questionsNext").addEventListener("click", () => setStep(3));
}

function renderDraft() {
  app.innerHTML = `
    <section class="card card-draft">
      <p class="card-kicker"><span class="kicker-line"></span> Your review</p>
      <h2>Review your draft</h2>
      <p class="subtitle">An AI draft based on your rating and selected details. Edit it to sound like you, or skip it entirely.</p>
      <div class="draft-status" id="draftStatus" role="status" aria-live="polite"></div>
      <label class="sr-only" for="draftText">Review draft</label>
      <textarea class="draft-text" id="draftText" aria-label="Review draft" placeholder="Write your own review if you prefer" disabled>${escapeHtml(state.draft)}</textarea>
      <div class="draft-tools">
        <button class="btn btn-ghost" id="skipDraft" type="button">Skip draft</button>
        <button class="btn btn-secondary" id="retryDraft" type="button" hidden>Try again</button>
      </div>
      <p class="tiny-note">Nothing is posted automatically. You decide what to share on Google.</p>
      <div class="actions">
        <button class="btn btn-ghost" id="backQuestions">Back</button>
        <button class="btn btn-primary" id="draftNext">Continue</button>
      </div>
    </section>`;

  document.getElementById("backQuestions").addEventListener("click", () => setStep(2));
  document.getElementById("skipDraft").addEventListener("click", () => {
    state.draft = "";
    state.draftStatus = "skipped";
    state.draftRequestId += 1;
    setStep(4);
  });
  document.getElementById("retryDraft").addEventListener("click", requestDraft);
  document.getElementById("draftText").addEventListener("input", (event) => {
    state.draft = event.currentTarget.value;
    if (state.draftStatus === "error" || state.draftStatus === "skipped") {
      state.draftStatus = "manual";
      updateDraftStatus();
    }
  });
  document.getElementById("draftNext").addEventListener("click", () => {
    state.draft = document.getElementById("draftText").value.trim();
    if (!state.draft) state.draftStatus = "skipped";
    setStep(4);
  });

  if (state.draft) {
    document.getElementById("draftText").disabled = false;
    updateDraftStatus();
  } else if (state.draftStatus === "error") {
    document.getElementById("draftText").disabled = false;
    updateDraftStatus();
  } else if (state.draftStatus === "manual") {
    document.getElementById("draftText").disabled = false;
    updateDraftStatus();
  } else {
    void requestDraft();
  }
}

async function requestDraft() {
  const requestId = ++state.draftRequestId;
  state.draftStatus = "loading";
  state.draftError = "";
  updateDraftStatus();
  const textarea = document.getElementById("draftText");
  if (textarea) textarea.disabled = true;
  const retryButton = document.getElementById("retryDraft");
  if (retryButton) retryButton.hidden = true;

  try {
    const response = await fetch("/api/drafts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        rating: state.rating,
        answers: state.answers,
        freeText: state.freeText,
        tags: state.tags
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "AI draft generation is unavailable.");
    if (!data.draft) throw new Error("The AI returned an empty draft. Please try again.");
    if (requestId !== state.draftRequestId) return;
    state.draft = data.draft;
    state.draftStatus = "generated";
  } catch (error) {
    if (requestId !== state.draftRequestId) return;
    state.draftError = error.message || "AI draft generation is temporarily unavailable.";
    state.draftStatus = "error";
  }

  if (state.step !== 3) return;
  const currentTextarea = document.getElementById("draftText");
  if (currentTextarea) {
    currentTextarea.value = state.draft;
    currentTextarea.disabled = false;
  }
  updateDraftStatus();
}

function updateDraftStatus() {
  const status = document.getElementById("draftStatus");
  const retryButton = document.getElementById("retryDraft");
  if (!status) return;
  const messages = {
    loading: ["Generating an AI draft from your answers…", "loading"],
    generated: ["AI-generated from your answers. Please review and edit before posting.", "success"],
    error: [state.draftError, "error"],
    manual: ["Write or edit your own review below.", "neutral"],
    skipped: ["You chose to continue without a draft.", "neutral"]
  };
  const [message, kind] = messages[state.draftStatus] || ["", "neutral"];
  status.textContent = message;
  status.className = `draft-status ${kind}`;
  if (retryButton) retryButton.hidden = state.draftStatus !== "error";
}

function renderFinal() {
  progressFill.style.transform = "scaleX(1)";
  stepLabel.textContent = "Ready";
  const lowRating = state.rating <= 3;
  app.innerHTML = `
    <section class="card card-final">
      <div class="success-icon">✓</div>
      <p class="card-kicker"><span class="kicker-line"></span> Your next step</p>
      <h2>Your feedback is ready</h2>
      <p class="subtitle">You can share your review on Google, whatever your rating. It will only be posted if you choose to submit it yourself.</p>
      ${lowRating
        ? `<div class="private-panel">
            <p><strong>Your feedback is shared privately with the restaurant team</strong></p>
            <p>You can still choose to share a review publicly on Google.</p>
            <p class="owner-alert-status" id="ownerAlertStatus" role="status" aria-live="polite">Saving your private feedback…</p>
          </div>`
        : ""}
      ${state.draft ? `<div class="review-preview" id="reviewPreview">${escapeHtml(state.draft)}</div>` : `<p class="tiny-note">You chose to continue without a draft. You can write your review directly on Google.</p>`}
      <div class="actions final-actions">
        ${state.draft ? `<button class="btn btn-secondary" id="copyReview" type="button">Copy review</button>` : ""}
        <a class="btn btn-primary" id="openGoogle" href="${escapeHtml(state.restaurant.googleReviewUrl)}" target="_blank" rel="noopener noreferrer">${state.draft ? "Open Google" : "Open Google Review"}</a>
      </div>
      <p class="submission-status" id="submissionStatus" role="status" aria-live="polite"></p>
    </section>`;

  document.getElementById("copyReview")?.addEventListener("click", copyReview);
  document.getElementById("openGoogle")?.addEventListener("click", () => {
    if (state.draft) void copyReview();
    void completeAfterSave();
  });
  void saveSubmission("abandoned", false);
}

async function saveSubmission(finalAction, completed) {
  if (state.submissionId) return state.submissionId;
  if (state.submissionPromise) return state.submissionPromise;
  state.submissionPromise = (async () => {
    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "content-type": "application/json", "x-device-id": getDeviceId() },
        body: JSON.stringify({
          rating: state.rating,
          answers: state.answers,
          freeText: state.freeText,
          tags: state.tags,
          visitType: state.visitType,
          draftText: state.draft,
          finalAction,
          completed,
          sendPrivate: false,
          entrySource: state.entrySource,
          tableNumber: state.tableNumber
        })
      });
      if (!response.ok) throw new Error("Your feedback could not be saved right now.");
      const data = await response.json();
      state.submissionId = data.id;
      if (data.alert) updateOwnerAlertStatus(data.alert.status);
      return state.submissionId;
    } catch (error) {
      state.submissionError = error.message;
      const status = document.getElementById("submissionStatus");
      if (status) status.textContent = state.submissionError;
      if (state.rating <= 3) updateOwnerAlertStatus("save_failed");
      console.error("Could not save submission:", error);
      return null;
    } finally {
      state.submissionPromise = null;
    }
  })();
  return state.submissionPromise;
}

function updateOwnerAlertStatus(status) {
  const element = document.getElementById("ownerAlertStatus");
  if (!element) return;
  const messages = {
    sent: "Your feedback was sent privately to the owner via Telegram.",
    not_configured: "Your feedback was saved, but private Telegram alerts are not configured.",
    failed: "Your feedback was saved, but Telegram could not be reached. The owner was not notified.",
    save_failed: "Your feedback could not be saved. Please try again."
  };
  element.textContent = messages[status] || "Your feedback was saved for the restaurant team.";
  element.dataset.state = status;
}

async function copyReview() {
  const text = state.draft.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    toast("Review copied");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    toast(copied ? "Review copied" : "Could not copy review");
  }
}

async function completeAfterSave() {
  await saveSubmission("abandoned", false);
  await completeSubmission("opened_google");
}

async function completeSubmission(finalAction, sendPrivate = false) {
  if (!state.submissionId) return;
  try {
    const response = await fetch(`/api/submissions/${state.submissionId}/complete`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ finalAction, sendPrivate })
    });
    if (!response.ok) throw new Error("The review action could not be recorded.");
  } catch (error) {
    console.error("Could not update submission:", error);
  }
}

function getDeviceId() {
  let id = localStorage.getItem("review-device-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("review-device-id", id);
  }
  return id;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char])
  );
}

function toast(message) {
  const element = document.createElement("div");
  element.className = "toast";
  element.textContent = message;
  document.body.appendChild(element);
  setTimeout(() => element.remove(), 2400);
}

init();
