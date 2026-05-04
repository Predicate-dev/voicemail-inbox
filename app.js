const CLINIC_TIMEZONE = "Australia/Sydney";
const MORNING_BATCH_AT = new Date("2026-05-04T07:32:00+10:00");
const PROCESSING_STEPS = [
  {
    title: "Overnight inbox",
    helper: "Voicemails land with transcript and caller metadata.",
  },
  {
    title: "Intent extraction",
    helper: "The system classifies why the patient called.",
  },
  {
    title: "Urgency scoring",
    helper: "Clinical cues and wording set callback timing.",
  },
  {
    title: "Review gaps",
    helper: "Missing identity or low-confidence transcripts are surfaced.",
  },
  {
    title: "Morning handoff",
    helper: "Each voicemail becomes a trackable work item.",
  },
];

const ACTION_OPTIONS = [
  "Callback patient",
  "Route to nurse triage",
  "Route to duty clinician",
  "Prepare repeat script",
  "Book or move appointment",
  "Send to billing",
  "Request more information",
  "Close after callback",
];

const rawVoicemails = [
  {
    id: "vm-001",
    clinic: "Harbour North",
    receivedAt: "2026-05-03T19:12:00+10:00",
    durationSec: 91,
    callerNumber: "0401556210",
    transcriptConfidence: 0.94,
    transcript:
      "Hi this is Helen Brooks, date of birth 14 March 1978. I'm out of my blood pressure tablets and I only have one left. Could someone call me tomorrow morning about a repeat script? You can reach me on 0401 556 210.",
  },
  {
    id: "vm-002",
    clinic: "Sunset East",
    receivedAt: "2026-05-03T20:43:00+10:00",
    durationSec: 73,
    callerNumber: "0410228994",
    transcriptConfidence: 0.91,
    transcript:
      "This is Tom Wilson calling about my daughter Sophie Wilson, she's six. She's had a fever for two days and tonight she's tugging at her ear and crying. If a nurse could call first thing in the morning that would be great, 0410 228 994.",
  },
  {
    id: "vm-003",
    clinic: "Harbour Central",
    receivedAt: "2026-05-03T21:15:00+10:00",
    durationSec: 49,
    callerNumber: "0433098771",
    transcriptConfidence: 0.97,
    transcript:
      "Um hi my name's Darren Lee. I missed a call about my blood test results. If someone can ring me back tomorrow after 3, that'd be great. DOB 22 11 1989. Number 0433 098 771.",
  },
  {
    id: "vm-004",
    clinic: "Sunset West",
    receivedAt: "2026-05-03T23:02:00+10:00",
    durationSec: 38,
    callerNumber: "0402665913",
    transcriptConfidence: 0.99,
    transcript:
      "Hello this is Maria Gomez, I need to cancel my 10am appointment with Dr Singh tomorrow because my son is sick. Please text me other times next week. 0402 665 913.",
  },
  {
    id: "vm-005",
    clinic: "Harbour North",
    receivedAt: "2026-05-04T05:52:00+10:00",
    durationSec: 58,
    callerNumber: "0407112640",
    transcriptConfidence: 0.92,
    transcript:
      "Hi this is Peter Nolan, 17 July 1954. I've had tightness in my chest since about midnight and I wasn't sure if I should leave a message or go in somewhere. Please ring me as soon as you open. 0407 112 640.",
  },
  {
    id: "vm-006",
    clinic: "Sunset East",
    receivedAt: "2026-05-04T06:05:00+10:00",
    durationSec: 64,
    callerNumber: "0455802144",
    transcriptConfidence: 0.88,
    transcript:
      "Hi, it's Jasmine Patel. I had a telehealth yesterday and Dr Chen said to call if the rash spread. It's on both arms this morning and my lips feel tingly. My number is 0455 802 144.",
  },
  {
    id: "vm-007",
    clinic: "Harbour Central",
    receivedAt: "2026-05-04T06:18:00+10:00",
    durationSec: 71,
    callerNumber: "0403884221",
    transcriptConfidence: 0.67,
    transcript:
      "Uh hey, this is Michael? I need another script for, I think it's the white inhaler, Ventolin maybe, before I fly this afternoon. Birth date is 3 May 1996. Call me on the number ending 221, sorry I'm driving through a tunnel.",
  },
  {
    id: "vm-008",
    clinic: "Sunset West",
    receivedAt: "2026-05-04T06:27:00+10:00",
    durationSec: 44,
    callerNumber: "0439724615",
    transcriptConfidence: 0.96,
    transcript:
      "Good morning, Priya Nair here, date of birth 09 02 1972. I'm checking if my referral to the cardiologist was sent. Could admin call me after 10? 0439 724 615.",
  },
  {
    id: "vm-009",
    clinic: "Harbour North",
    receivedAt: "2026-05-04T06:46:00+10:00",
    durationSec: 55,
    callerNumber: "0400817443",
    transcriptConfidence: 0.9,
    transcript:
      "Hi, this is Kelly James calling for my dad Robert James. His leg wound dressing is leaking again and the nurse said to let the clinic know if that happened. Please call me back on 0400 817 443.",
  },
  {
    id: "vm-010",
    clinic: "Sunset East",
    receivedAt: "2026-05-04T06:58:00+10:00",
    durationSec: 36,
    callerNumber: "0412888131",
    transcriptConfidence: 0.99,
    transcript:
      "This is Ben Murray. I got a text saying my account is overdue but I already paid last week. Can billing call me? 0412 888 131.",
  },
  {
    id: "vm-011",
    clinic: "Harbour Central",
    receivedAt: "2026-05-04T07:03:00+10:00",
    durationSec: 47,
    callerNumber: "0451600932",
    transcriptConfidence: 0.93,
    transcript:
      "Hi my name is Amina Saleh. I'm about eight weeks pregnant and I've started spotting a little this morning. Not sure if I should be worried. Please call me back on 0451 600 932.",
  },
  {
    id: "vm-012",
    clinic: "Sunset West",
    receivedAt: "2026-05-04T07:11:00+10:00",
    durationSec: 31,
    callerNumber: "0409555019",
    transcriptConfidence: 0.84,
    transcript:
      "Hi this is Greg. I think I need an appointment for my knee, it's been sore for months. Not urgent. You can ring me whenever.",
  },
  {
    id: "vm-013",
    clinic: "Harbour North",
    receivedAt: "2026-05-04T07:14:00+10:00",
    durationSec: 83,
    callerNumber: "0422446108",
    transcriptConfidence: 0.61,
    transcript:
      "Hi, Anika Roberts speaking. Since starting the new tablets I've been dizzy and a bit sick in the mornings. I couldn't catch the medication name on the transcript when I listened back, sorry. Please call me after school drop-off on 0422 446 108.",
  },
  {
    id: "vm-014",
    clinic: "Sunset East",
    receivedAt: "2026-05-04T07:19:00+10:00",
    durationSec: 42,
    callerNumber: "0431885402",
    transcriptConfidence: 0.95,
    transcript:
      "Hello, this is Naomi Clarke. Our family has just moved and I need the kids' immunisation records sent to our new school. If admin can let me know what they need from me, that would help. 0431 885 402.",
  },
];

const state = {
  items: [],
  selectedId: null,
  filters: {
    search: "",
    focus: "all",
    site: "all",
    status: "all",
    sortBy: "priority",
  },
  lastProcessedAt: MORNING_BATCH_AT,
};

const els = {
  metrics: document.querySelector("#metrics"),
  workflowStrip: document.querySelector("#workflowStrip"),
  voicemailList: document.querySelector("#voicemailList"),
  detailView: document.querySelector("#detailView"),
  queueSummary: document.querySelector("#queueSummary"),
  processBatchBtn: document.querySelector("#processBatchBtn"),
  assignUrgentBtn: document.querySelector("#assignUrgentBtn"),
  searchInput: document.querySelector("#searchInput"),
  focusFilter: document.querySelector("#focusFilter"),
  siteFilter: document.querySelector("#siteFilter"),
  statusFilter: document.querySelector("#statusFilter"),
  sortBy: document.querySelector("#sortBy"),
  emptyStateTemplate: document.querySelector("#emptyStateTemplate"),
};

const INTENT_RULES = [
  {
    id: "billing",
    label: "Billing question",
    owner: "Billing",
    baseScore: 8,
    keywords: ["account", "billing", "paid last week", "overdue"],
  },
  {
    id: "scheduling",
    label: "Appointment change",
    owner: "Front desk",
    baseScore: 10,
    keywords: ["cancel", "appointment", "reschedule", "book", "times next week"],
  },
  {
    id: "results",
    label: "Results follow-up",
    owner: "Front desk",
    baseScore: 18,
    keywords: ["results", "blood test", "missed a call"],
  },
  {
    id: "referral",
    label: "Referral or records",
    owner: "Admin",
    baseScore: 14,
    keywords: ["referral", "records", "school", "immunisation"],
  },
  {
    id: "medication",
    label: "Medication request",
    owner: "Scripts queue",
    baseScore: 24,
    keywords: ["script", "tablets", "inhaler", "ventolin", "repeat"],
  },
  {
    id: "pregnancy",
    label: "Pregnancy concern",
    owner: "Nurse triage",
    baseScore: 55,
    keywords: ["pregnant", "spotting"],
  },
  {
    id: "clinical",
    label: "Clinical concern",
    owner: "Nurse triage",
    baseScore: 20,
    keywords: [
      "fever",
      "chest",
      "wound",
      "rash",
      "dizzy",
      "sick",
      "pain",
      "tingly",
      "crying",
      "leaking",
    ],
  },
];

const URGENCY_PHRASES = [
  { pattern: /(?:chest (?:pain|tightness)|tightness in my chest)/i, score: 95, reason: "Potential emergency symptom mentioned" },
  { pattern: /lips feel tingly/i, score: 44, reason: "Possible allergic reaction symptom" },
  { pattern: /spotting/i, score: 40, reason: "Pregnancy-related bleeding concern" },
  { pattern: /wound dressing.*leaking/i, score: 34, reason: "Wound care escalation requested" },
  { pattern: /fever/i, score: 28, reason: "Fever mentioned" },
  { pattern: /crying/i, score: 8, reason: "Caller described escalating discomfort" },
  { pattern: /only have one left/i, score: 18, reason: "Medication supply nearly exhausted" },
  { pattern: /fly this afternoon/i, score: 12, reason: "Time-sensitive travel constraint" },
  { pattern: /first thing/i, score: 7, reason: "Requested early callback" },
  { pattern: /as soon as you open/i, score: 12, reason: "Requested opening-time callback" },
  { pattern: /not urgent/i, score: -22, reason: "Caller explicitly marked this low urgency" },
];

const MEDICATION_HINTS = [
  "blood pressure tablets",
  "ventolin",
  "inhaler",
  "new tablets",
];

const SYMPTOM_HINTS = [
  { pattern: /(?:chest (?:pain|tightness)|tightness in my chest)/i, label: "Chest tightness" },
  { pattern: /fever/i, label: "Fever" },
  { pattern: /ear/i, label: "Ear pain" },
  { pattern: /rash/i, label: "Spreading rash" },
  { pattern: /lips feel tingly/i, label: "Tingling lips" },
  { pattern: /wound dressing.*leaking/i, label: "Leaking wound dressing" },
  { pattern: /spotting/i, label: "Spotting in early pregnancy" },
  { pattern: /dizzy/i, label: "Dizziness" },
  { pattern: /sick in the mornings/i, label: "Nausea" },
  { pattern: /knee/i, label: "Longstanding knee pain" },
];

init();

function init() {
  setupSiteFilter();
  processBatch();
  bindEvents();
}

function setupSiteFilter() {
  const sites = [...new Set(rawVoicemails.map((item) => item.clinic))];
  const markup = sites
    .map((site) => `<option value="${site}">${site}</option>`)
    .join("");
  els.siteFilter.insertAdjacentHTML("beforeend", markup);
}

function bindEvents() {
  els.processBatchBtn.addEventListener("click", rerunBatch);
  els.assignUrgentBtn.addEventListener("click", assignUrgentQueue);
  els.searchInput.addEventListener("input", (event) => {
    state.filters.search = event.target.value.trim().toLowerCase();
    render();
  });
  els.focusFilter.addEventListener("change", (event) => {
    state.filters.focus = event.target.value;
    render();
  });
  els.siteFilter.addEventListener("change", (event) => {
    state.filters.site = event.target.value;
    render();
  });
  els.statusFilter.addEventListener("change", (event) => {
    state.filters.status = event.target.value;
    render();
  });
  els.sortBy.addEventListener("change", (event) => {
    state.filters.sortBy = event.target.value;
    render();
  });

  els.voicemailList.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-quick-action]");
    if (actionBtn) {
      event.stopPropagation();
      applyQuickAction(actionBtn.dataset.quickAction);
      return;
    }

    const card = event.target.closest("[data-card-id]");
    if (card) {
      state.selectedId = card.dataset.cardId;
      render();
    }
  });

  els.detailView.addEventListener("click", (event) => {
    const action = event.target.closest("[data-detail-action]");
    if (!action || !state.selectedId) {
      return;
    }

    const selected = getItem(state.selectedId);
    if (!selected) {
      return;
    }

    if (action.dataset.detailAction === "save") {
      const status = document.querySelector("#detailStatus").value;
      const owner = document.querySelector("#detailOwner").value;
      const nextAction = document.querySelector("#detailNextAction").value;
      const note = document.querySelector("#detailNotes").value.trim();

      selected.status = status;
      selected.owner = owner;
      selected.nextActionLabel = nextAction;
      if (note) {
        selected.notes = note;
      }
      appendLog(selected, "Queue updated from the detail panel.");
      render();
      return;
    }

    if (action.dataset.detailAction === "resolve") {
      selected.status = "Resolved";
      selected.needsReview = false;
      appendLog(selected, "Marked resolved after follow-up.");
      render();
      return;
    }

    if (action.dataset.detailAction === "flag") {
      selected.status = selected.priority.level === "Critical" ? "Awaiting clinician" : "Triage in progress";
      selected.needsReview = true;
      appendLog(selected, "Flagged for additional human review.");
      render();
    }
  });

  els.detailView.addEventListener("input", (event) => {
    if (event.target.id !== "detailNotes" || !state.selectedId) {
      return;
    }

    const selected = getItem(state.selectedId);
    if (selected) {
      selected.notes = event.target.value;
    }
  });
}

function rerunBatch() {
  els.processBatchBtn.disabled = true;
  els.processBatchBtn.textContent = "Reprocessing…";
  document.querySelector(".topline-panel").classList.remove("pulse");
  window.setTimeout(() => {
    processBatch();
    document.querySelector(".topline-panel").classList.add("pulse");
    els.processBatchBtn.disabled = false;
    els.processBatchBtn.textContent = "Re-run overnight triage";
  }, 550);
}

function processBatch() {
  state.lastProcessedAt = new Date(MORNING_BATCH_AT.getTime() + Math.floor(Math.random() * 4) * 60000);
  state.items = rawVoicemails.map((raw) => buildWorkItem(raw));
  state.selectedId = state.items[0]?.id ?? null;
  render();
}

function buildWorkItem(raw) {
  const extracted = extractFacts(raw);
  const intent = detectIntent(raw.transcript);
  const urgency = scoreUrgency(raw, intent, extracted);
  const missingDetails = findMissingDetails(raw, extracted, intent, urgency);
  const confidence = scoreConfidence(raw, extracted, missingDetails, urgency, intent);
  const needsReview = confidence < 0.72 || urgency.level === "Critical" || missingDetails.some((item) => item.severity === "high");
  const dueAt = computeDueAt(urgency.level);
  const summary = buildSummary(extracted, intent, urgency);
  const nextStep = recommendNextStep(intent, urgency, extracted, missingDetails);
  const notes = "";
  const owner = needsReview && urgency.level === "Critical" ? "Duty clinician" : nextStep.owner;

  return {
    ...raw,
    extracted,
    intent,
    urgencyReasons: urgency.reasons,
    priority: {
      level: urgency.level,
      score: urgency.score,
      sla: urgency.sla,
      queue: urgency.queue,
      dueAt,
    },
    summary,
    nextStep,
    nextActionLabel: nextStep.actionLabel,
    missingDetails,
    confidence,
    needsReview,
    owner,
    status: owner === "Duty clinician" ? "Awaiting clinician" : "New",
    notes,
    estimatedSecondsSaved: estimateSecondsSaved(raw.durationSec, confidence),
    activityLog: [
      {
        at: state.lastProcessedAt.toISOString(),
        body: `Auto-triaged as ${intent.label.toLowerCase()} and routed to ${owner}.`,
      },
      {
        at: state.lastProcessedAt.toISOString(),
        body: `Summary, urgency signals, and next step generated without opening the recording.`,
      },
    ],
  };
}

function extractFacts(raw) {
  const transcript = raw.transcript;
  const callerName = matchName([
    /\bthis is ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
    /\bmy name'?s ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
    /\bmy name is ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
    /\bit's ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
    /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}) here\b/i,
    /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}) speaking\b/i,
  ], transcript);

  const relationMatch = transcript.match(/\b(?:about|for) my (daughter|son|dad|mum|mom|father|mother)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i);
  const patientName = relationMatch ? titleCase(relationMatch[2]) : callerName;
  const relationship = relationMatch ? titleCase(relationMatch[1]) : null;
  const dobMatch = transcript.match(
    /\b(?:date of birth|birth date|dob)\s*(?:is|:)?\s*([0-9]{1,2}(?:\s|\/|-)[0-9]{1,2}(?:\s|\/|-)[0-9]{2,4}|[0-9]{1,2}\s+[A-Za-z]+\s+[0-9]{4})/i,
  );
  const fallbackDobMatch = transcript.match(/\b([0-9]{1,2}\s+[A-Za-z]+\s+[0-9]{4})\b/);
  const appointmentMatch = transcript.match(/\b(\d{1,2}(?::\d{2})?\s?(?:am|pm)) appointment\b/i);
  const preferredWindow = extractPreferredWindow(transcript);
  const explicitNumber = normalizePhone(findTranscriptPhone(transcript));
  const fallbackPhone = normalizePhone(raw.callerNumber);
  const callbackNumber = explicitNumber || fallbackPhone;
  const phoneSource = explicitNumber ? "transcript" : "caller ID";
  const medications = MEDICATION_HINTS.filter((item) => new RegExp(item, "i").test(transcript)).map(titleCase);
  const symptoms = SYMPTOM_HINTS.filter((item) => item.pattern.test(transcript)).map((item) => item.label);

  return {
    callerName: callerName || "Unknown caller",
    patientName: patientName || "Unknown patient",
    relationship,
    dob: dobMatch
      ? dobMatch[1].replace(/\s+/g, " ").trim()
      : fallbackDobMatch
        ? fallbackDobMatch[1].replace(/\s+/g, " ").trim()
        : null,
    callbackNumber,
    phoneSource,
    medications,
    symptoms,
    preferredWindow,
    appointmentTime: appointmentMatch ? appointmentMatch[1] : null,
    communicationPreference: /text me/i.test(transcript) ? "SMS" : "Phone",
  };
}

function detectIntent(transcript) {
  const lower = transcript.toLowerCase();
  let bestRule = INTENT_RULES[INTENT_RULES.length - 1];
  let bestScore = -1;

  INTENT_RULES.forEach((rule) => {
    const hits = rule.keywords.filter((keyword) => lower.includes(keyword));
    const score = rule.baseScore + hits.length * 8 + getIntentBonus(rule, lower);
    if (hits.length > 0 && score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  });

  return bestRule;
}

function getIntentBonus(rule, lower) {
  let bonus = 0;

  if (rule.id === "scheduling" && lower.includes("appointment")) {
    bonus += 16;
  }

  if (rule.id === "scheduling" && (lower.includes("cancel") || lower.includes("reschedule"))) {
    bonus += 12;
  }

  if (rule.id === "results" && lower.includes("results")) {
    bonus += 10;
  }

  if (rule.id === "referral" && (lower.includes("referral") || lower.includes("records"))) {
    bonus += 8;
  }

  if (rule.id === "medication" && (lower.includes("script") || lower.includes("tablets") || lower.includes("inhaler"))) {
    bonus += 8;
  }

  if (rule.id === "pregnancy" && lower.includes("pregnant")) {
    bonus += 10;
  }

  if (rule.id === "clinical" && lower.includes("chest")) {
    bonus += 8;
  }

  return bonus;
}

function scoreUrgency(raw, intent, extracted) {
  const transcript = raw.transcript;
  let score = intent.baseScore;
  const reasons = [`Intent classified as ${intent.label.toLowerCase()}.`];

  URGENCY_PHRASES.forEach((signal) => {
    if (signal.pattern.test(transcript)) {
      score += signal.score;
      reasons.push(signal.reason);
    }
  });

  if (extracted.relationship && intent.id === "clinical") {
    score += 6;
    reasons.push("Third-party caller reporting a current clinical issue.");
  }

  if (/she's six|he's six|child|daughter|son/i.test(transcript)) {
    score += 7;
    reasons.push("Child-related call elevated for quicker review.");
  }

  if (raw.transcriptConfidence < 0.72) {
    reasons.push("Transcript confidence is low, so urgency needs human confirmation.");
  }

  let level = "Low";
  let sla = "Complete within 2 business days";
  let queue = "Routine";

  if (score >= 110) {
    level = "Critical";
    sla = "Callback within 5 minutes of opening";
    queue = "Call now";
  } else if (score >= 55) {
    level = "High";
    sla = "Callback before 8:30 AM";
    queue = "This morning";
  } else if (score >= 24) {
    level = "Medium";
    sla = "Handle before lunch";
    queue = "Today";
  }

  return { score, level, sla, queue, reasons };
}

function findMissingDetails(raw, extracted, intent, urgency) {
  const gaps = [];

  if (!hasLikelyFullName(extracted.patientName)) {
    gaps.push({
      severity: urgency.level === "Critical" ? "high" : "medium",
      text: "Patient identity is incomplete; confirm full name before closing the task.",
    });
  }

  if (!extracted.dob && ["medication", "results", "pregnancy", "clinical"].includes(intent.id)) {
    gaps.push({
      severity: urgency.level === "Critical" ? "high" : "medium",
      text: "No date of birth captured for a call that likely needs record access.",
    });
  }

  if (extracted.phoneSource === "caller ID" && urgency.level !== "Low") {
    gaps.push({
      severity: "medium",
      text: "Callback number fell back to caller ID rather than a clear spoken number.",
    });
  }

  if (raw.transcriptConfidence < 0.72) {
    gaps.push({
      severity: "high",
      text: "Transcript confidence is low. Review summary carefully before acting.",
    });
  }

  if (urgency.level === "Critical") {
    gaps.push({
      severity: "high",
      text: "Clinical urgency is too high to leave solely in automation. Human escalation required.",
    });
  }

  return gaps;
}

function scoreConfidence(raw, extracted, missingDetails, urgency, intent) {
  let score = raw.transcriptConfidence;

  if (!hasLikelyFullName(extracted.patientName)) {
    score -= 0.1;
  }

  if (!extracted.dob && ["clinical", "medication", "pregnancy", "results"].includes(intent.id)) {
    score -= 0.05;
  }

  if (extracted.phoneSource === "caller ID") {
    score -= 0.05;
  }

  score -= missingDetails.filter((item) => item.severity === "high").length * 0.05;
  score -= missingDetails.filter((item) => item.severity === "medium").length * 0.03;

  if (urgency.level === "Critical") {
    score = Math.min(score, 0.74);
  }

  return clamp(score, 0.46, 0.99);
}

function buildSummary(extracted, intent, urgency) {
  const name = extracted.patientName;
  const symptomSummary = extracted.symptoms[0];
  const medication = extracted.medications[0];

  if (intent.id === "pregnancy") {
    return `${name} reported spotting in early pregnancy and needs a same-morning callback.`;
  }

  if (intent.id === "clinical" && symptomSummary) {
    return `${name} reported ${symptomSummary.toLowerCase()} and should be reviewed ${urgency.level === "Critical" ? "immediately" : "this morning"}.`;
  }

  if (intent.id === "medication" && medication) {
    return `${name} asked for help with ${medication.toLowerCase()} and may run out today.`;
  }

  if (intent.id === "results") {
    return `${name} missed a results callback and asked to be called back at a specific time.`;
  }

  if (intent.id === "scheduling") {
    return `${name} needs an appointment change, with SMS preferred for new options.`;
  }

  if (intent.id === "billing") {
    return `${name} wants a billing discrepancy checked before the account is chased again.`;
  }

  if (intent.id === "referral") {
    return `${name} needs admin follow-up about records or referral progress.`;
  }

  return `${name} left a voicemail that needs routine admin follow-up.`;
}

function recommendNextStep(intent, urgency, extracted, missingDetails) {
  if (urgency.level === "Critical") {
    return {
      owner: "Duty clinician",
      actionLabel: "Route to duty clinician",
      text: "Immediate callback by the duty clinician. Retry twice if unanswered and send the clinic safety SMS wording.",
    };
  }

  if (intent.id === "pregnancy") {
    return {
      owner: "Nurse triage",
      actionLabel: "Route to nurse triage",
      text: "Nurse callback before 8:30 AM to confirm bleeding amount, pain, and same-day review needs.",
    };
  }

  if (intent.id === "clinical") {
    return {
      owner: "Nurse triage",
      actionLabel: "Route to nurse triage",
      text:
        missingDetails.length > 0
          ? "Nurse reviews summary first, then confirms identity and callback details before advice."
          : "Nurse callback this morning using the structured summary rather than the full recording.",
    };
  }

  if (intent.id === "medication") {
    return {
      owner: "Scripts queue",
      actionLabel: "Prepare repeat script",
      text: "Send to scripts queue, then admin calls back once the prescription plan is confirmed.",
    };
  }

  if (intent.id === "results") {
    return {
      owner: "Front desk",
      actionLabel: "Callback patient",
      text: `Place a timed callback ${extracted.preferredWindow ? extracted.preferredWindow.toLowerCase() : "today"} and confirm whether a clinician follow-up booking is required.`,
    };
  }

  if (intent.id === "scheduling") {
    return {
      owner: "Front desk",
      actionLabel: "Book or move appointment",
      text: "Release the appointment slot, offer alternatives by SMS, and keep the original voicemail attached to the task.",
    };
  }

  if (intent.id === "billing") {
    return {
      owner: "Billing",
      actionLabel: "Send to billing",
      text: "Verify the payment status before contacting the patient again, then send a short update.",
    };
  }

  if (intent.id === "referral") {
    return {
      owner: "Admin",
      actionLabel: "Request more information",
      text: "Admin confirms whether the referral or records request is already in flight, then updates the patient without replaying the voicemail.",
    };
  }

  return {
    owner: "Admin",
    actionLabel: "Request more information",
    text: "Front desk confirms the remaining missing details and routes onward only if needed.",
  };
}

function computeDueAt(level) {
  const minuteOffset = {
    Critical: 5,
    High: 45,
    Medium: 180,
    Low: 1440,
  }[level];

  return new Date(MORNING_BATCH_AT.getTime() + minuteOffset * 60_000);
}

function estimateSecondsSaved(durationSec, confidence) {
  const reduction = confidence < 0.72 ? 0.4 : confidence < 0.84 ? 0.58 : 0.76;
  return Math.round(durationSec * reduction);
}

function assignUrgentQueue() {
  const urgentItems = state.items.filter(
    (item) => item.priority.level === "Critical" || item.priority.level === "High",
  );

  urgentItems.forEach((item) => {
    item.owner = item.priority.level === "Critical" ? "Duty clinician" : "Nurse triage";
    item.status = item.priority.level === "Critical" ? "Awaiting clinician" : "Triage in progress";
    appendLog(item, `Urgent queue assignment sent to ${item.owner}.`);
  });

  render();
}

function applyQuickAction(itemId) {
  const item = getItem(itemId);
  if (!item) {
    return;
  }

  if (item.priority.level === "Critical") {
    item.owner = "Duty clinician";
    item.status = "Awaiting clinician";
    appendLog(item, "Escalated immediately from the queue card.");
  } else if (item.needsReview) {
    item.status = "Triage in progress";
    appendLog(item, "Opened for human review.");
  } else if (item.intent.id === "billing") {
    item.status = "Triage in progress";
    item.owner = "Billing";
    appendLog(item, "Sent to billing queue.");
  } else {
    item.status = "Awaiting callback";
    appendLog(item, "Moved into active callback work.");
  }

  state.selectedId = item.id;
  render();
}

function appendLog(item, body) {
  item.activityLog.unshift({
    at: new Date().toISOString(),
    body,
  });
}

function render() {
  const filteredItems = getFilteredItems();
  ensureSelectedVisible(filteredItems);
  renderMetrics();
  renderWorkflow();
  renderQueue(filteredItems);
  renderDetail();
}

function renderMetrics() {
  const items = state.items;
  const urgentCount = items.filter((item) => ["Critical", "High"].includes(item.priority.level)).length;
  const reviewCount = items.filter((item) => item.needsReview).length;
  const savedMinutes = Math.round(items.reduce((total, item) => total + item.estimatedSecondsSaved, 0) / 60);
  const resolvedCount = items.filter((item) => item.status === "Resolved").length;
  const cards = [
    {
      label: "Overnight voicemails",
      value: items.length,
      meta: `${items.filter((item) => item.status !== "Resolved").length} still active this morning`,
    },
    {
      label: "Urgent callbacks",
      value: urgentCount,
      meta: "Calls that should be handled before routine admin work",
    },
    {
      label: "Needs review",
      value: reviewCount,
      meta: "Missing details or low-confidence transcripts surfaced explicitly",
    },
    {
      label: "Listening avoided",
      value: `${savedMinutes} min`,
      meta: `${resolvedCount} already resolved without reopening audio`,
    },
  ];

  els.metrics.innerHTML = cards
    .map(
      (card) => `
        <article class="metric-card">
          <p class="metric-label">${card.label}</p>
          <p class="metric-value">${card.value}</p>
          <p class="metric-meta">${card.meta}</p>
        </article>
      `,
    )
    .join("");
}

function renderWorkflow() {
  const urgentCount = state.items.filter((item) => ["Critical", "High"].includes(item.priority.level)).length;
  const reviewCount = state.items.filter((item) => item.needsReview).length;
  const markup = PROCESSING_STEPS.map((step, index) => {
    const value =
      index === 0
        ? `${state.items.length} received`
        : index === 1
          ? `${state.items.length} classified`
          : index === 2
            ? `${urgentCount} urgent`
            : index === 3
              ? `${reviewCount} flagged`
              : `${state.items.length} tasks ready`;

    return `
      <article class="workflow-step">
        <small>Step ${index + 1}</small>
        <strong>${step.title}</strong>
        <p>${value}</p>
        <small>${step.helper}</small>
      </article>
    `;
  }).join("");

  els.workflowStrip.innerHTML = markup;
}

function renderQueue(items) {
  const summary = `${items.length} ${pluralize(items.length, "item", "items")} shown • last triage run ${formatTime(
    state.lastProcessedAt,
  )}`;
  els.queueSummary.textContent = summary;

  if (items.length === 0) {
    els.voicemailList.innerHTML = "";
    els.voicemailList.append(els.emptyStateTemplate.content.cloneNode(true));
    return;
  }

  els.voicemailList.innerHTML = items
    .map((item) => {
      const cardClass = `priority-${item.priority.level.toLowerCase()}`;
      const quickActionLabel =
        item.priority.level === "Critical"
          ? "Escalate now"
          : item.needsReview
            ? "Review details"
            : item.intent.id === "billing"
              ? "Send billing"
            : item.intent.id === "scheduling"
              ? "Move booking"
              : "Start task";

      return `
        <article class="voicemail-card ${cardClass} ${
          item.id === state.selectedId ? "selected" : ""
        }" data-card-id="${item.id}">
          <div class="card-row">
            <div class="card-title-group">
              <p class="section-label">${item.clinic} • ${formatTime(item.receivedAt)}</p>
              <h3>${item.extracted.patientName}</h3>
            </div>
            <div class="chip-row">
              <span class="chip priority-${item.priority.level.toLowerCase()}">${item.priority.level}</span>
              ${item.needsReview ? '<span class="chip review">Needs review</span>' : ""}
              <span class="chip status">${item.status}</span>
            </div>
          </div>

          <p class="card-summary">${item.summary}</p>

          <div class="chip-row">
            <span class="badge">${item.intent.label}</span>
            <span class="badge">${item.owner}</span>
            <span class="badge">${item.priority.sla}</span>
            <span class="badge">${Math.round(item.confidence * 100)}% confidence</span>
          </div>

          <div class="queue-stats">
            <div class="chip-row">
              <span class="queue-stat">Callback: ${formatPhone(item.extracted.callbackNumber)}</span>
              <span class="queue-stat">Saved ${formatSavedTime(item.estimatedSecondsSaved)}</span>
            </div>
            <button
              class="button button-secondary quick-action"
              type="button"
              data-quick-action="${item.id}"
            >
              ${quickActionLabel}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDetail() {
  const item = getItem(state.selectedId);
  if (!item) {
    els.detailView.innerHTML = `<div class="empty-state"><h3>Select a work item</h3><p>The structured details for the voicemail will appear here.</p></div>`;
    return;
  }

  const detailFields = [
    ["Patient", item.extracted.patientName],
    ["Caller", item.extracted.relationship ? `${item.extracted.callerName} (${item.extracted.relationship})` : item.extracted.callerName],
    ["Callback number", formatPhone(item.extracted.callbackNumber)],
    ["Preferred contact", item.extracted.communicationPreference],
    ["Date of birth", item.extracted.dob || "Not captured"],
    ["Preferred window", item.extracted.preferredWindow || "Any time"],
  ];

  const managementStatusOptions = [
    "New",
    "Triage in progress",
    "Awaiting callback",
    "Awaiting clinician",
    "Resolved",
  ];

  const ownerOptions = [
    "Front desk",
    "Admin",
    "Billing",
    "Scripts queue",
    "Nurse triage",
    "Duty clinician",
  ];

  els.detailView.innerHTML = `
    <div class="detail-stack">
      <section class="detail-card">
        <div class="detail-heading">
          <div>
            <p class="section-label">${item.clinic} • ${formatLongDate(item.receivedAt)}</p>
            <h3>${item.extracted.patientName}</h3>
            <div class="detail-chip-row">
              <span class="detail-pill priority-${item.priority.level.toLowerCase()}">${item.priority.level}</span>
              <span class="detail-pill">${item.intent.label}</span>
              <span class="detail-pill">${item.owner}</span>
              <span class="detail-pill">${Math.round(item.confidence * 100)}% confidence</span>
            </div>
          </div>
          <div class="detail-pill">${item.status}</div>
        </div>

        <p class="detail-summary">${item.summary}</p>

        <div class="detail-grid">
          ${detailFields
            .map(
              ([label, value]) => `
                <div class="detail-field">
                  <span>${label}</span>
                  <strong>${value}</strong>
                </div>
              `,
            )
            .join("")}
        </div>
      </section>

      <section class="detail-card section">
        <h4>Recommended next step</h4>
        <p>${item.nextStep.text}</p>
        <div class="chip-row">
          <span class="badge">Due: ${formatDueLabel(item.priority)}</span>
          <span class="badge">Queue: ${item.priority.queue}</span>
          <span class="badge">Audio optional</span>
        </div>
      </section>

      <section class="detail-card section">
        <h4>Why the system prioritised this</h4>
        <ul class="list">
          ${item.urgencyReasons.map((reason) => `<li>${reason}</li>`).join("")}
        </ul>
      </section>

      <section class="detail-card section">
        <h4>What staff still need to decide</h4>
        <ul class="list">
          ${
            item.missingDetails.length > 0
              ? item.missingDetails.map((detail) => `<li>${detail.text}</li>`).join("")
              : "<li>No blocking gaps detected. Human review is still responsible for final clinical judgment.</li>"
          }
        </ul>
      </section>

      <section class="management-card">
        <p class="section-label">Manage item</p>
        <div class="management-grid">
          <label class="field">
            <span>Status</span>
            <select id="detailStatus">
              ${managementStatusOptions
                .map((status) => `<option value="${status}" ${status === item.status ? "selected" : ""}>${status}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Owner</span>
            <select id="detailOwner">
              ${ownerOptions
                .map((owner) => `<option value="${owner}" ${owner === item.owner ? "selected" : ""}>${owner}</option>`)
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Next step</span>
            <select id="detailNextAction">
              ${ACTION_OPTIONS
                .map(
                  (action) =>
                    `<option value="${action}" ${
                      action === item.nextActionLabel ? "selected" : ""
                    }>${action}</option>`,
                )
                .join("")}
            </select>
          </label>
          <label class="field">
            <span>Internal note</span>
            <textarea id="detailNotes" rows="4" placeholder="Track handoff, callback outcome, or caveats.">${item.notes}</textarea>
          </label>
        </div>
        <div class="management-actions">
          <button class="button button-primary" type="button" data-detail-action="save">Update queue</button>
          <button class="button button-success" type="button" data-detail-action="resolve">Mark resolved</button>
          <button class="button button-warning" type="button" data-detail-action="flag">Flag for human review</button>
        </div>
      </section>

      <section class="transcript-card section">
        <h4>Transcript snapshot</h4>
        <p>Full audio stays attached, but staff can usually work from this structured item instead.</p>
        <div class="transcript-box">${item.transcript}</div>
      </section>

      <section class="detail-card section">
        <h4>Activity log</h4>
        <div class="log-list">
          ${item.activityLog
            .map(
              (entry) => `
                <article class="log-item">
                  <time>${formatLongDate(entry.at)}</time>
                  <p>${entry.body}</p>
                </article>
              `,
            )
            .join("")}
        </div>
      </section>
    </div>
  `;
}

function getFilteredItems() {
  let items = [...state.items];

  if (state.filters.search) {
    items = items.filter((item) =>
      [
        item.extracted.patientName,
        item.extracted.callerName,
        item.summary,
        item.transcript,
        item.intent.label,
        item.clinic,
      ]
        .join(" ")
        .toLowerCase()
        .includes(state.filters.search),
    );
  }

  if (state.filters.focus === "urgent") {
    items = items.filter((item) => ["Critical", "High"].includes(item.priority.level));
  }

  if (state.filters.focus === "review") {
    items = items.filter((item) => item.needsReview);
  }

  if (state.filters.focus === "today") {
    items = items.filter((item) => item.priority.level === "Medium" || item.priority.level === "High");
  }

  if (state.filters.focus === "routine") {
    items = items.filter((item) => item.priority.level === "Low");
  }

  if (state.filters.site !== "all") {
    items = items.filter((item) => item.clinic === state.filters.site);
  }

  if (state.filters.status !== "all") {
    items = items.filter((item) => item.status === state.filters.status);
  }

  const priorityWeight = {
    Critical: 4,
    High: 3,
    Medium: 2,
    Low: 1,
  };

  items.sort((a, b) => {
    if (state.filters.sortBy === "priority") {
      return (
        priorityWeight[b.priority.level] - priorityWeight[a.priority.level] ||
        a.priority.dueAt - b.priority.dueAt
      );
    }

    if (state.filters.sortBy === "due") {
      return a.priority.dueAt - b.priority.dueAt;
    }

    if (state.filters.sortBy === "oldest") {
      return new Date(a.receivedAt) - new Date(b.receivedAt);
    }

    return new Date(b.receivedAt) - new Date(a.receivedAt);
  });

  return items;
}

function ensureSelectedVisible(items) {
  if (items.length === 0) {
    state.selectedId = null;
    return;
  }

  const stillVisible = items.some((item) => item.id === state.selectedId);
  if (!stillVisible) {
    state.selectedId = items[0].id;
  }
}

function getItem(id) {
  return state.items.find((item) => item.id === id);
}

function matchName(patterns, transcript) {
  for (const pattern of patterns) {
    const match = transcript.match(pattern);
    if (match) {
      return titleCase(match[1].replace(/\?$/, "").trim());
    }
  }

  return null;
}

function hasLikelyFullName(value) {
  return Boolean(value && value.trim().split(/\s+/).length >= 2);
}

function extractPreferredWindow(transcript) {
  if (/after (\d{1,2})/i.test(transcript)) {
    const hour = transcript.match(/after (\d{1,2})/i)[1];
    return `After ${hour}:00`;
  }

  if (/first thing/i.test(transcript)) {
    return "First thing in the morning";
  }

  if (/tomorrow morning/i.test(transcript)) {
    return "Tomorrow morning";
  }

  if (/whenever/i.test(transcript)) {
    return "Any time";
  }

  if (/after school drop-off/i.test(transcript)) {
    return "After school drop-off";
  }

  return null;
}

function findTranscriptPhone(transcript) {
  const match = transcript.match(/0\d(?:[\s-]?\d){8,9}/);
  return match ? match[0] : null;
}

function normalizePhone(value) {
  if (!value) {
    return null;
  }

  const digits = value.replace(/\D/g, "");
  if (digits.length < 9) {
    return null;
  }

  return digits.slice(0, 10);
}

function formatPhone(value) {
  if (!value) {
    return "Not captured";
  }

  const digits = value.replace(/\D/g, "");
  if (digits.length !== 10) {
    return value;
  }

  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
}

function formatSavedTime(seconds) {
  if (seconds < 60) {
    return `${seconds} sec`;
  }

  const roundedMinutes = Math.round(seconds / 60);
  return `${roundedMinutes} ${pluralize(roundedMinutes, "min", "min")}`;
}

function formatDueLabel(priority) {
  if (priority.level === "Low") {
    return "Routine follow-up";
  }

  return formatTime(priority.dueAt);
}

function titleCase(value) {
  return value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function pluralize(count, singular, plural) {
  return count === 1 ? singular : plural;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatTime(value) {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: CLINIC_TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatLongDate(value) {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: CLINIC_TIMEZONE,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}
