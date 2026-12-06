const state = {
  step: 1,
  rating: 0,
  answers: {},
  freeText: "",
  tags: [],
  visitType: "dine_in",
  draft: "",
  draftMode: "ai",
  submissionId: null,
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
      googleReviewUrl: "https://www.google.com/search?q=Biriyani+Zone+Bengaluru+reviews#sv=CAESzQEKuQEStgEKd0FERGJXZWFiV2ktcGJ5ZXU4eV91UlBaT0dCa21tWjZkbVBNQzlDY05yenh1YUdOQ2Q3dTd1dFRGZFNyOVBLb3FNUnNpTHBiZWZtTjBIRV9YYnQteTl1c1hxY0Y0ZXBkNy14NGViaU43Ml9HbnlIRjZWYUxnTUJrEhdva0FWYTZ1d0g4X1J3Y3NQdDZhNWtBbxoiQUhOMEU3R3BKSGtUQ1NOaU00dGNKb0U3M3Jjd3hpZnhrQRIEODA1MRoBMyoAMAA4AUAAGAAgte7n0QxKAhAB"
    };
  }
  document.title = `${state.restaurant.name} | Share your experience`;
  document.getElementById("restaurantName").textContent = state.restaurant.name;
  document.getElementById("brandMark").textContent = state.restaurant.name.split(" ").map((word) => word[0]).join("").slice(0, 2);
  render();
}

function setStep(step) {
  state.step = step;
  progressFill.style.width = `${step * 25}%`;
  stepLabel.textContent = step === 4 ? "Final step" : `Step ${step} of 4`;
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
}

function render() {
  if (state.step === 1) renderRating();
  if (state.step === 2) renderQuestions();
  if (state.step === 3) renderDraft();
  if (state.step === 4) renderFinal();
}

function renderRating() {
  const labels = ["", "Very poor", "Could be better", "Okay", "Good", "Excellent"];
  app.innerHTML = `
    <section class="card">
      <h2>Good biryani deserves a good word.</h2>
      <p class="subtitle">Tap a star to share your experience.</p>
      <div class="stars" role="radiogroup" aria-label="Overall rating">
        ${[1,2,3,4,5].map((rating) => `
          <button class="star ${state.rating === rating ? "selected" : ""}" data-rating="${rating}"
            aria-label="${rating} star${rating === 1 ? "" : "s"}" aria-checked="${state.rating === rating}" role="radio">
            ★
          </button>`).join("")}
      </div>
      <p class="rating-label">${state.rating ? labels[state.rating] : ""}</p>
      <div class="actions">
        <button class="btn btn-primary" id="ratingNext" ${state.rating ? "" : "disabled"}>Continue</button>
      </div>
      <p class="tiny-note" style="text-align:center">
        <a href="#" id="skipGoogle">Skip and go straight to Google</a>
      </p>
    </section>`;

  app.querySelectorAll(".star").forEach((button) => {
    button.addEventListener("click", () => {
      state.rating = Number(button.dataset.rating);
      render();
    });
  });
  document.getElementById("ratingNext")?.addEventListener("click", () => setStep(2));
  document.getElementById("skipGoogle")?.addEventListener("click", (event) => {
    event.preventDefault();
    if (state.restaurant?.googleReviewUrl) {
      window.open(state.restaurant.googleReviewUrl, "_blank", "noopener,noreferrer");
    }
  });
}

function optionGroup(name, label, options, className = "") {
  return `
    <div class="question">
      <span class="question-label">${label}</span>
      <div class="options-grid ${className}">
        ${options.map((option) => `
          <button class="option ${state.answers[name] === option.value ? "selected" : ""}"
            data-answer="${name}" data-value="${option.value}" type="button">${option.label}</button>
        `).join("")}
      </div>
    </div>`;
}

function renderQuestions() {
  const foodOptions = [
    ["great", "Great"], ["good", "Good"], ["okay", "Okay"], ["poor", "Poor"]
  ].map(([value, label]) => ({ value, label }));
  const ratingOptions = [
    ["great", "Great"], ["good", "Good"], ["okay", "Okay"], ["poor", "Poor"]
  ].map(([value, label]) => ({ value, label }));

  app.innerHTML = `
    <section class="card">
      <h2>A little more detail</h2>
      <p class="subtitle">This helps make your review specific and useful.</p>
      ${optionGroup("food", "How was the food?", foodOptions)}
      ${optionGroup("service", "How was the service?", ratingOptions)}
      ${optionGroup("ambience", "How was the ambience?", ratingOptions)}
      ${optionGroup("value", "How was the value?", [
        { value: "great", label: "Great" }, { value: "good", label: "Good" },
        { value: "okay", label: "Okay" }, { value: "poor", label: "Poor" }
      ])}
      <div class="question">
        <span class="question-label">Which dish did you have?</span>
        <div class="options-grid">
          ${state.restaurant.menuItems.slice(0, 6).map((dish) => `
            <button class="option ${state.answers.dish === dish ? "selected" : ""}"
              data-answer="dish" data-value="${dish}" type="button">${dish}</button>`).join("")}
          <button class="option ${state.answers.dish === "Other" ? "selected" : ""}"
            data-answer="dish" data-value="Other" type="button">Other</button>
        </div>
      </div>
      ${optionGroup("visitType", "Visit type", [
        { value: "dine_in", label: "Dine-in" }, { value: "takeaway", label: "Takeaway" },
        { value: "delivery", label: "Delivery" }
      ], "three")}
      ${state.rating < 3 ? `
        <div class="question">
          <span class="question-label">What could we improve?</span>
          <textarea id="freeText" rows="3" placeholder="Tell us what didn't go well (optional)...">${escapeHtml(state.freeText)}</textarea>
        </div>
        <div class="question">
          <span class="question-label">Choose any that apply</span>
          <div class="options-grid">
            ${["Slow service", "Taste", "Hygiene", "Price", "Staff behaviour", "Wait time"].map((tag) =>
              `<button class="option ${state.tags.includes(tag) ? "selected" : ""}" data-tag="${tag}" type="button">${tag}</button>`
            ).join("")}
          </div>
        </div>` : ""}
      <div class="actions">
        <button class="btn btn-ghost" id="backToRating">Back</button>
        <button class="btn btn-primary" id="questionsNext">Continue</button>
      </div>
    </section>`;

  app.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.answer;
      state.answers[name] = button.dataset.value;
      if (name === "visitType") state.visitType = button.dataset.value;
      render();
    });
  });
  app.querySelectorAll("[data-tag]").forEach((button) => {
    button.addEventListener("click", () => {
      const tag = button.dataset.tag;
      state.tags = state.tags.includes(tag) ? state.tags.filter((item) => item !== tag) : [...state.tags, tag];
      render();
    });
  });
  const freeText = document.getElementById("freeText");
  freeText?.addEventListener("input", () => { state.freeText = freeText.value; });
  document.getElementById("backToRating").addEventListener("click", () => setStep(1));
  document.getElementById("questionsNext").addEventListener("click", () => {
    if (state.rating < 3) {
      state.draft = fallbackDraft();
      setStep(4);
    } else {
      setStep(3);
    }
  });
}

async function renderDraft() {
  progressFill.style.width = "75%";
  stepLabel.textContent = "Step 3 of 4";
  const positiveReview = state.rating >= 3;
  app.innerHTML = `
    <section class="card">
      <h2>Your review draft</h2>
      <p class="subtitle">${positiveReview
        ? "Based only on the options you selected. This draft cannot be rewritten or typed manually."
        : "Based only on what you selected. Edit it freely or write your own."}</p>
      ${positiveReview
        ? `<div class="review-preview" id="draftText" role="textbox" aria-readonly="true">Loading draft...</div>`
        : `<textarea class="draft-text" id="draftText" aria-label="Review draft" placeholder="Write or edit your review...">Loading draft...</textarea>
          <div class="draft-tools">
            <button class="btn btn-secondary" id="rewriteSelf">Rewrite myself</button>
            <button class="btn btn-ghost" id="skipDraft">Skip draft</button>
          </div>`}
      <p class="tiny-note">Nothing is posted automatically. You remain in control of the final review.</p>
      <div class="actions">
        <button class="btn btn-ghost" id="backQuestions">Back</button>
        <button class="btn btn-primary" id="draftNext">Review & continue</button>
      </div>
    </section>`;

  document.getElementById("backQuestions").addEventListener("click", () => setStep(2));
  if (!positiveReview) {
    document.getElementById("rewriteSelf").addEventListener("click", () => {
      state.draftMode = "manual";
      const textarea = document.getElementById("draftText");
      textarea.value = "";
      textarea.focus();
    });
    document.getElementById("skipDraft").addEventListener("click", () => {
      state.draftMode = "skipped";
      document.getElementById("draftText").value = "";
    });
  }
  document.getElementById("draftNext").addEventListener("click", () => {
    const draftElement = document.getElementById("draftText");
    state.draft = positiveReview
      ? (draftElement.textContent || "").trim()
      : draftElement.value.trim();
    setStep(4);
  });

  if (state.draftMode === "ai" && !state.draft) {
    try {
      const response = await fetch("/api/drafts", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rating: state.rating,
          answers: state.answers,
          freeText: state.freeText
        })
      });
      const data = await response.json();
      state.draft = data.draft || fallbackDraft();
    } catch {
      state.draft = fallbackDraft();
    }
  }
  const textarea = document.getElementById("draftText");
  if (textarea) {
    if (positiveReview) {
      textarea.textContent = state.draft || fallbackDraft();
    } else {
      textarea.value = state.draft || (state.draftMode === "skipped" ? "" : fallbackDraft());
    }
  }
}

function fallbackDraft() {
  const parts = [];
  if (state.answers.dish) parts.push(`I had ${state.answers.dish}.`);
  if (state.answers.food) parts.push(`The food was ${state.answers.food}.`);
  if (state.answers.service) parts.push(`The service was ${state.answers.service}.`);
  if (state.answers.ambience) parts.push(`The ambience was ${state.answers.ambience}.`);
  if (state.freeText) parts.push(`What I didn't like: ${state.freeText}`);
  return parts.join("\n");
}

function renderFinal() {
  progressFill.style.width = "100%";
  stepLabel.textContent = "Ready";
  const lowRating = state.rating < 3;
  app.innerHTML = `
    <section class="card">
      <div class="success-icon">✓</div>
      <h2>${lowRating ? "Thank you for telling us" : "Thank you for sharing"}</h2>
      <p class="subtitle">${lowRating
        ? "Your feedback has been sent privately to the owner. It is not being posted on Google."
        : "Copy your review, then open Google and post it from your own account."}</p>
      ${lowRating
        ? `<div class="private-panel">
            <p><strong>Sent privately</strong></p>
            ${state.draft ? `<div class="review-preview">${escapeHtml(state.draft)}</div>` : ""}
            <p>This feedback is stored for the restaurant team and can be reviewed through Telegram.</p>
          </div>`
        : `${state.draft ? `<div class="review-preview" id="reviewPreview">${escapeHtml(state.draft)}</div>` : ""}
          <div class="actions">
            <button class="btn btn-secondary" id="copyReview">${state.draft ? "Copy review" : "Copy text"}</button>
            <button class="btn btn-primary" id="openGoogle">Open Google</button>
          </div>
        `}
    </section>`;

  document.getElementById("copyReview")?.addEventListener("click", copyReview);
  document.getElementById("openGoogle")?.addEventListener("click", openGoogle);
  document.getElementById("sendPrivate")?.addEventListener("click", sendPrivate);
  saveSubmission(lowRating ? "sent_private" : "abandoned", lowRating);
}

async function saveSubmission(finalAction, completed) {
  if (state.submissionId) return state.submissionId;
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
    if (response.ok) {
      const data = await response.json();
      state.submissionId = data.id;
    }
  } catch {}
  return state.submissionId;
}

async function copyReview() {
  const text = state.draft || fallbackDraft();
  try {
    await navigator.clipboard.writeText(text);
    toast("Review copied");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    toast("Review copied");
  }
}

async function openGoogle() {
  await copyReview();
  await completeSubmission("opened_google");
  window.open(state.restaurant.googleReviewUrl, "_blank", "noopener,noreferrer");
}

async function sendPrivate() {
  const button = document.getElementById("sendPrivate");
  button.disabled = true;
  button.textContent = "Sending...";
  await completeSubmission("sent_private", true);
  button.textContent = "Sent privately";
  toast("Feedback sent privately");
}

async function completeSubmission(finalAction, sendPrivate = false) {
  if (!state.submissionId) return;
  try {
    await fetch(`/api/submissions/${state.submissionId}/complete`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ finalAction, sendPrivate })
    });
  } catch {}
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
