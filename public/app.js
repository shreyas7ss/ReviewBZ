const topicGroups = {
  liked: {
    label: "What you liked",
    topics: [
      ["taste", "Taste"],
      ["biriyani", "Biriyani"],
      ["portion_size", "Portion size"],
      ["service", "Service"],
      ["ambience", "Ambience"],
      ["value_for_money", "Value for money"],
      ["cleanliness", "Cleanliness"],
      ["quick_service", "Quick service"]
    ]
  },
  improve: {
    label: "What could be better",
    topics: [
      ["waiting_time", "Waiting time"],
      ["pricing", "Pricing"],
      ["spice_level", "Spice level"],
      ["seating", "Seating"]
    ]
  }
};

const state = {
  screen: "welcome",
  restaurant: null,
  topics: { liked: [], improve: [] },
  draft: "",
  draftStatus: "idle",
  draftRequestId: 0,
  messageAlert: null,
  tableNumber: new URLSearchParams(window.location.search).get("table") || ""
};

const app = document.getElementById("app");
const slug = window.location.pathname.split("/").filter(Boolean).pop() || "biriyani-zone";

async function init() {
  try {
    const response = await fetch(`/api/restaurants/${encodeURIComponent(slug)}`);
    if (!response.ok) throw new Error("Restaurant details could not be loaded.");
    state.restaurant = await response.json();
    document.title = `${state.restaurant.name} | Your experience`;
    render();
  } catch (error) {
    app.innerHTML = `
      <section class="screen screen-welcome">
        <div class="welcome-content">
          <img class="welcome-logo" src="/logo.png" alt="Biriyani Zone" width="132" height="102" />
          <h1>We could not load this page</h1>
          <p class="subtitle">Please check your connection and try again.</p>
          <button class="btn btn-primary" id="reloadPage" type="button">Try again</button>
        </div>
      </section>`;
    document.getElementById("reloadPage").addEventListener("click", init);
    console.error("Could not load restaurant:", error);
  } finally {
    app.setAttribute("aria-busy", "false");
  }
}

function render() {
  if (state.screen === "welcome") renderWelcome();
  if (state.screen === "topics") renderTopics();
  if (state.screen === "draft") renderDraft();
  if (state.screen === "manager") renderManager();
  if (state.screen === "sent") renderSent();
  app.setAttribute("aria-busy", "false");
}

function setScreen(screen) {
  state.screen = screen;
  window.scrollTo({ top: 0 });
  render();
}

function resetDraft() {
  state.draft = "";
  state.draftStatus = "idle";
  state.draftRequestId += 1;
}

function renderWelcome() {
  app.innerHTML = `
    <section class="screen screen-welcome">
      <div class="welcome-content">
        <img class="welcome-logo" src="/logo.png" alt="${escapeHtml(state.restaurant.name)}" width="132" height="102" />
        <h1>Thanks for dining with us</h1>
        <div class="choice-list">
          <button class="choice-card" id="chooseGoogle" type="button">
            <span class="choice-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            </span>
            <span class="choice-copy">
              <span class="choice-title">Leave a Google Review</span>
              <span class="choice-description">Choose topics and get an editable draft.</span>
            </span>
            <span class="choice-arrow" aria-hidden="true">›</span>
          </button>
          <button class="choice-card" id="chooseManager" type="button">
            <span class="choice-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.7A8 8 0 1 1 21 12Z"/></svg>
            </span>
            <span class="choice-copy">
              <span class="choice-title">Message Our Manager</span>
              <span class="choice-description">Share a concern privately with our team.</span>
            </span>
            <span class="choice-arrow" aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>`;

  document.getElementById("chooseGoogle").addEventListener("click", () => setScreen("topics"));
  document.getElementById("chooseManager").addEventListener("click", () => setScreen("manager"));
}

function renderProgress(active) {
  return `
    <div class="step-progress" role="img" aria-label="Step ${active} of 3">
      <span class="progress-dot ${active === 1 ? "active" : ""}"></span>
      <span class="progress-dot ${active === 2 ? "active" : ""}"></span>
      <span class="progress-dot"></span>
    </div>`;
}

function renderBackButton(label = "Go back") {
  return `
    <button class="back-button" type="button" aria-label="${label}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
    </button>`;
}

function renderTopics() {
  const topicCount = state.topics.liked.length + state.topics.improve.length;
  app.innerHTML = `
    <section class="screen screen-flow">
      <header class="flow-header">${renderBackButton()}</header>
      <div class="flow-panel">
        ${renderProgress(1)}
        <h1>Tap what you want to mention</h1>
        <p class="subtitle">AI helps turn your selected topics into a draft.</p>
        ${Object.entries(topicGroups).map(([group, data]) => `
          <section class="topic-group" aria-labelledby="${group}Heading">
            <h2 class="group-heading" id="${group}Heading">${data.label}</h2>
            <div class="chip-list">
              ${data.topics.map(([value, label]) => {
                const selected = state.topics[group].includes(value);
                return `<button class="topic-chip ${selected ? "selected" : ""}" type="button"
                  data-group="${group}" data-topic="${value}" aria-pressed="${selected}">${label}</button>`;
              }).join("")}
            </div>
          </section>`).join("")}
        <div class="panel-spacer"></div>
        <button class="btn btn-primary btn-block" id="writeReview" type="button" ${topicCount ? "" : "disabled"}>Write my review</button>
        <p class="form-hint" id="topicHint">${topicCount ? "" : "Pick at least one to continue."}</p>
      </div>
    </section>`;

  app.querySelector(".back-button").addEventListener("click", () => setScreen("welcome"));
  app.querySelectorAll(".topic-chip").forEach((button) => {
    button.addEventListener("click", () => {
      const { group, topic } = button.dataset;
      state.topics[group] = state.topics[group].includes(topic)
        ? state.topics[group].filter((value) => value !== topic)
        : [...state.topics[group], topic];
      resetDraft();
      renderTopics();
      app.querySelector(`[data-group="${group}"][data-topic="${topic}"]`)?.focus();
    });
  });
  document.getElementById("writeReview").addEventListener("click", () => setScreen("draft"));
}

function renderDraft() {
  app.innerHTML = `
    <section class="screen screen-flow">
      <header class="flow-header">${renderBackButton()}</header>
      <div class="flow-panel draft-panel">
        ${renderProgress(2)}
        <h1>Your draft review</h1>
        <p class="subtitle">Change anything so it sounds like you. It is your review, in your words.</p>
        <div class="draft-status" id="draftStatus" role="status" aria-live="polite"></div>
        <label class="sr-only" for="draftText">Your review</label>
        <textarea class="draft-text" id="draftText" maxlength="1500" placeholder="Write your own review if you prefer" readonly>${escapeHtml(state.draft)}</textarea>
        <div class="draft-actions">
          <button class="btn btn-secondary btn-block" id="copyAndOpen" type="button">Copy and open Google <span aria-hidden="true">↗</span></button>
          <p class="draft-note">Then paste it and post on Google.</p>
          <button class="text-button" id="skipDraft" type="button">Skip draft and open Google</button>
          <button class="text-button" id="changePicks" type="button">Change my picks</button>
          <button class="text-button retry-button" id="retryDraft" type="button" hidden>Try again</button>
        </div>
      </div>
    </section>`;

  app.querySelector(".back-button").addEventListener("click", () => setScreen("topics"));
  document.getElementById("skipDraft").addEventListener("click", () => {
    const textarea = document.getElementById("draftText");
    if (textarea) textarea.value = "";
    void copyAndOpenGoogle();
  });
  document.getElementById("changePicks").addEventListener("click", () => {
    resetDraft();
    setScreen("topics");
  });
  document.getElementById("retryDraft").addEventListener("click", requestDraft);
  document.getElementById("copyAndOpen").addEventListener("click", copyAndOpenGoogle);
  if (state.draftStatus === "idle") void requestDraft();
  else updateDraftStatus();
}

async function requestDraft() {
  const requestId = ++state.draftRequestId;
  state.draft = "";
  state.draftStatus = "loading";
  updateDraftStatus();

  const textarea = document.getElementById("draftText");
  if (textarea) {
    textarea.value = "";
    textarea.readOnly = true;
  }

  try {
    const response = await fetch("/api/drafts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ topics: state.topics })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "AI draft generation is unavailable.");
    if (typeof data.draft !== "string" || !data.draft.trim()) {
      throw new Error("The AI returned an empty draft. Please write your own or try again.");
    }
    if (requestId !== state.draftRequestId) return;
    state.draft = data.draft;
    state.draftStatus = "ready";
  } catch (error) {
    if (requestId !== state.draftRequestId) return;
    state.draftStatus = "error";
    state.draftError = error.message || "AI draft generation is temporarily unavailable.";
  }

  if (state.screen !== "draft") return;
  const currentTextarea = document.getElementById("draftText");
  if (currentTextarea) {
    currentTextarea.value = state.draft;
    currentTextarea.readOnly = false;
  }
  updateDraftStatus();
}

function updateDraftStatus() {
  const status = document.getElementById("draftStatus");
  const retryButton = document.getElementById("retryDraft");
  if (!status) return;
  const messages = {
    loading: ["Writing your review…", "loading"],
    ready: ["Review and edit this draft so it reflects your experience.", "neutral"],
    error: [state.draftError || "AI draft unavailable. Write your own review or try again.", "error"]
  };
  const [message, kind] = messages[state.draftStatus] || ["", "neutral"];
  status.textContent = message;
  status.className = `draft-status ${kind}`;
  if (retryButton) retryButton.hidden = state.draftStatus !== "error";
}

async function copyAndOpenGoogle() {
  const url = state.restaurant.googleReviewUrl;
  if (!url) {
    toast("Google review link is not configured.");
    return;
  }

  const text = document.getElementById("draftText")?.value.trim() || "";
  let clipboardWrite = null;
  let fallbackCopied = false;
  if (text) {
    try {
      const result = navigator.clipboard?.writeText(text);
      if (result) clipboardWrite = result.then(() => true, () => false);
    } catch {}
    fallbackCopied = copyTextFallback(text);
  }

  window.open(url, "_blank", "noopener,noreferrer");
  if (!text) {
    toast("Google opened. You can write your review there.");
    return;
  }

  const copied = clipboardWrite ? await clipboardWrite : false;
  if (copied || fallbackCopied) {
    toast("Review copied. Paste it on Google.");
  } else {
    toast("Google opened. Copy the draft manually before posting.");
  }
}

function copyTextFallback(text) {
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.focus();
  area.select();
  area.setSelectionRange(0, area.value.length);
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

function renderManager() {
  app.innerHTML = `
    <section class="screen screen-flow">
      <header class="flow-header">${renderBackButton()}</header>
      <div class="flow-panel manager-panel">
        <h1>Need something fixed?</h1>
        <p class="subtitle">Use this form to share a concern with our team.</p>
        <form id="managerForm" novalidate>
          <div class="field-group">
            <label for="managerMessage">What is the issue?</label>
            <textarea id="managerMessage" name="message" maxlength="1200" required
              placeholder="For example: wrong order, long wait, cleanliness. Add your table number so we can find you fast."></textarea>
          </div>
          <div class="field-group">
            <label for="managerName">Name <span>(optional)</span></label>
            <input id="managerName" name="name" type="text" maxlength="100" autocomplete="name" placeholder="Your name" />
          </div>
          <div class="field-group">
            <label for="managerPhone">Phone <span>(optional, if you want a reply)</span></label>
            <input id="managerPhone" name="phone" type="tel" maxlength="40" autocomplete="tel" placeholder="Phone number" />
          </div>
          <div class="honeypot" aria-hidden="true">
            <label for="managerWebsite">Leave this field empty</label>
            <input id="managerWebsite" name="website" type="text" tabindex="-1" autocomplete="off" />
          </div>
          <p class="form-error" id="managerError" role="alert"></p>
          <button class="btn btn-primary btn-block manager-submit" id="sendMessage" type="submit" disabled>Send to our team now</button>
        </form>
      </div>
    </section>`;

  app.querySelector(".back-button").addEventListener("click", () => setScreen("welcome"));
  const form = document.getElementById("managerForm");
  const message = document.getElementById("managerMessage");
  const submit = document.getElementById("sendMessage");
  message.addEventListener("input", () => {
    submit.disabled = message.value.trim().length < 3;
    document.getElementById("managerError").textContent = "";
  });
  form.addEventListener("submit", sendManagerMessage);
}

async function sendManagerMessage(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.getElementById("managerMessage").value.trim();
  const name = document.getElementById("managerName").value.trim();
  const phone = document.getElementById("managerPhone").value.trim();
  const website = document.getElementById("managerWebsite").value;
  const submit = document.getElementById("sendMessage");
  const errorElement = document.getElementById("managerError");
  if (message.length < 3) {
    errorElement.textContent = "Please tell us a little more so we can help.";
    return;
  }

  submit.disabled = true;
  submit.textContent = "Sending…";
  errorElement.textContent = "";
  try {
    const response = await fetch("/api/manager-messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-device-id": getDeviceId() },
      body: JSON.stringify({ message, name, phone, website, tableNumber: state.tableNumber })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Your message could not be sent. Please try again.");
    state.messageAlert = data.alert || { status: "not_configured" };
    setScreen("sent");
  } catch (error) {
    errorElement.textContent = error.message || "Your message could not be sent. Please try again.";
    submit.disabled = false;
    submit.textContent = "Send to our team now";
  }
}

function renderSent() {
  const alertStatus = state.messageAlert?.status;
  const notificationText = alertStatus === "sent"
    ? "Your message has been delivered to our team."
    : "Your message was saved, but we could not notify the team automatically. Please speak to a staff member.";
  const notificationClass = alertStatus === "sent" ? "" : "delivery-warning";
  app.innerHTML = `
    <section class="screen screen-flow sent-screen">
      <div class="flow-panel sent-panel">
        <div class="success-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 5 5L19 7.5"/></svg>
        </div>
        <h1>Message sent</h1>
        <p class="subtitle ${notificationClass}">${notificationText}</p>
        <button class="btn btn-primary btn-block" id="backToStart" type="button">Back to start</button>
      </div>
    </section>`;
  document.getElementById("backToStart").addEventListener("click", () => {
    state.topics = { liked: [], improve: [] };
    resetDraft();
    state.messageAlert = null;
    setScreen("welcome");
  });
}

function getDeviceId() {
  try {
    let id = localStorage.getItem("review-device-id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("review-device-id", id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char])
  );
}

function toast(message) {
  const element = document.createElement("div");
  element.className = "toast";
  element.setAttribute("role", "status");
  element.textContent = message;
  document.body.appendChild(element);
  setTimeout(() => element.remove(), 2800);
}

init();
