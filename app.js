const UPDATED_AT = new Date("2026-05-03T20:15:00-07:00");

const WORKFLOW_STEPS = [
  { title: "Starter template", helper: "Begin from a GP pattern instead of a blank form." },
  { title: "Hours and scope", helper: "Tell NightWatch when it answers and where it stops." },
  { title: "Booking policy", helper: "Express new-patient and same-day rules without scripting." },
  { title: "Clinician rules", helper: "Capture doctor-specific acceptance rules in one place." },
  { title: "Safety defaults", helper: "Lock emergency behavior and choose softer escalation paths." },
  { title: "Scenario preview", helper: "Watch real calls change before anything goes live." },
];

const LOCKED_DEFAULTS = [
  {
    title: "Emergency symptoms",
    detail:
      "Chest pain, stroke symptoms, collapse, suicidal intent, and severe shortness of breath always trigger emergency guidance and a clinic alert.",
  },
  {
    title: "Controlled medications",
    detail:
      "Controlled prescriptions never auto-complete. NightWatch can only collect context and create an approval-ready task.",
  },
  {
    title: "Abnormal results",
    detail:
      "Potentially abnormal or clinician-flagged results are never read out by automation.",
  },
  {
    title: "Named approvals",
    detail:
      "Any approval path becomes a named work item with callback target, reason, and owning staff lane.",
  },
  {
    title: "Structured handoff",
    detail:
      "NightWatch never hands staff a raw transcript alone. It always generates a structured artifact.",
  },
];

const STANDARDIZED_SURFACES = [
  "Starter templates for common GP operating patterns",
  "Locked emergency behavior and controlled-medication boundaries",
  "A fixed handoff schema instead of bespoke free-text notes",
  "Common exception categories such as results, paperwork, and home visits",
];

const CONFIGURABLE_SURFACES = [
  "Business-hours vs after-hours coverage",
  "Booking ownership for existing and new patients",
  "Per-clinician new-patient acceptance and booking scope",
  "Moderate-risk after-hours escalation path",
  "Results, paperwork, script, and home-visit routing",
  "Tone and detail level of the staff handoff",
];

const OPTION_LABELS = {
  "hours.businessCoverage": {
    overflow: "Answer overflow after 3 rings",
    "every-call": "Answer every business-hours call",
    "after-hours-only": "Only answer after hours",
  },
  "hours.overflowRings": {
    "2": "After 2 rings",
    "3": "After 3 rings",
    "5": "After 5 rings",
  },
  "hours.afterHoursMode": {
    "triage-and-messages": "Triage urgent calls and capture routine requests",
    "messages-only": "Capture messages only after hours",
    "urgent-only": "Handle urgent calls only after hours",
  },
  "hours.routineAfterHours": {
    "structured-voicemail": "Create a structured voicemail task",
    "callback-task": "Create a next-day callback request",
    "morning-inbox": "Drop into the morning inbox only",
  },
  "hours.handoffChannel": {
    "task-board": "Shared task board",
    "front-desk-inbox": "Front-desk inbox",
    "manager-alert": "Manager alert for escalations",
  },
  "booking.existingPatients": {
    "auto-book": "Book directly for existing patients",
    "callback-request": "Capture and queue a callback request",
    "staff-only": "Leave booking decisions with staff",
  },
  "booking.newPatients": {
    "offer-open-clinicians": "Offer clinicians who accept new patients",
    "approval-for-all": "Collect details and request approval for all",
    "no-new-patients": "Do not accept new patients automatically",
  },
  "booking.closedClinician": {
    "offer-alternatives": "Offer alternate clinicians first",
    "approval-task": "Create an approval task for the requested clinician",
    "decline-and-message": "Politely decline and invite manual follow-up",
  },
  "booking.sameDayUrgent": {
    "nurse-review": "Nurse reviews before booking",
    "urgent-slot-request": "Create a same-day slot request",
    "staff-only": "Front desk or nurse handles manually",
  },
  "booking.cancellations": {
    "sms-reschedule": "Cancel and send SMS reschedule options",
    "front-desk-task": "Create a front-desk callback task",
    voicemail: "Capture as a voicemail task",
  },
  "safety.tone": {
    calm: "Calm and clinical",
    warm: "Warm and reassuring",
    direct: "Concise and direct",
  },
  "safety.moderateAfterHours": {
    "nurse-callback": "Create a nurse callback for opening time",
    "urgent-care-advice": "Advise urgent care when symptoms worsen",
    "morning-review": "Queue for morning review only",
  },
  "safety.urgentEscalation": {
    "immediate-alert": "Alert the on-call path immediately",
    "open-alert": "Alert the clinic at opening",
  },
  "safety.resultsRelease": {
    "staff-callback": "Staff callback for all results requests",
    "secure-message-normal-only": "Secure message only for clearly normal results",
    "staff-only": "Never release results automatically",
  },
  "safety.pregnancyConcerns": {
    "nurse-same-morning": "Same-morning nurse callback",
    "urgent-care-if-worse": "Urgent care advice if red flags worsen",
  },
  "exceptions.repeatScriptsAfterHours": {
    "scripts-queue": "Send to scripts queue for the morning",
    "nurse-review": "Send to nurse review if clinically relevant",
    "not-supported": "Do not promise script turnaround after hours",
  },
  "exceptions.controlledScripts": {
    "staff-approval": "Always require staff approval",
    "not-supported": "Do not process these requests automatically",
  },
  "exceptions.paperwork": {
    "admin-task": "Create an admin follow-up task",
    "callback-request": "Create a callback request for staff",
    "portal-message": "Guide the patient to the portal and log the request",
  },
  "exceptions.homeVisits": {
    "staff-callback": "Create a staff callback task",
    "manager-review": "Escalate to the practice manager",
    "not-supported": "Explain that staff must assess manually",
  },
  "exceptions.workcover": {
    "admin-review": "Send to admin review",
    "callback-request": "Create a callback request",
    "not-supported": "Explain that staff will review manually",
  },
  "handoff.detailLevel": {
    "structured-brief": "Structured brief",
    "full-checklist": "Full checklist",
    "clinical-summary": "Clinical summary",
  },
  "handoff.followUpTone": {
    warm: "Warm callback promises",
    neutral: "Neutral callback promises",
    direct: "Direct callback promises",
  },
  "clinician.newPatients": {
    open: "Accepting new patients",
    approval: "Approval required",
    closed: "Not accepting new patients",
  },
  "clinician.bookingScope": {
    "all-visits": "All visits",
    "existing-only": "Existing patients only",
    "telehealth-follow-up-only": "Telehealth follow-up only",
  },
};

const PRIORITY_ORDER = {
  Immediate: 4,
  "Before opening": 3,
  "Before lunch": 2,
  Routine: 1,
};

const SCENARIOS = [
  {
    id: "scn-001",
    title: "New patient asks specifically for Dr Patel",
    time: "business",
    intent: "new-patient-specific",
    summary:
      "10:15 AM: a new patient wants the first available new-patient appointment with Dr Oliver Patel, who is currently closed to new patients.",
  },
  {
    id: "scn-002",
    title: "New patient will see any available GP",
    time: "business",
    intent: "new-patient-open",
    summary:
      "11:40 AM: a new patient is happy to see any GP taking new patients next week.",
  },
  {
    id: "scn-003",
    title: "Parent needs a same-day fever appointment",
    time: "business",
    intent: "same-day-urgent",
    summary:
      "1:20 PM: a parent calls saying their child has had a fever since overnight and wants the next same-day slot.",
  },
  {
    id: "scn-004",
    title: "Existing patient wants to cancel and rebook",
    time: "business",
    intent: "cancellation",
    summary:
      "2:45 PM: an existing patient needs to cancel tomorrow's appointment and wants new options by text.",
  },
  {
    id: "scn-005",
    title: "After-hours repeat script request",
    time: "after-hours",
    intent: "repeat-script",
    summary:
      "8:10 PM: a patient has one blood pressure tablet left and asks for a repeat script tomorrow morning.",
  },
  {
    id: "scn-006",
    title: "After-hours spreading rash",
    time: "after-hours",
    intent: "moderate-clinical",
    summary:
      "9:15 PM: a patient says a rash has spread since their telehealth visit and asks whether someone should call back tonight or first thing in the morning.",
  },
  {
    id: "scn-007",
    title: "After-hours chest pain",
    time: "after-hours",
    intent: "emergency",
    summary:
      "11:20 PM: a patient reports chest pain and asks whether they should wait for the clinic to open.",
  },
  {
    id: "scn-008",
    title: "Normal results callback request",
    time: "business",
    intent: "results-normal",
    summary:
      "3:30 PM: a patient missed a callback about normal blood test results and wants the update today.",
  },
  {
    id: "scn-009",
    title: "After-hours home visit request",
    time: "after-hours",
    intent: "home-visit",
    summary:
      "6:50 PM: a carer asks whether a GP can do a home visit tomorrow for an elderly parent.",
  },
  {
    id: "scn-010",
    title: "After-hours paperwork and referral request",
    time: "after-hours",
    intent: "paperwork",
    summary:
      "7:35 PM: a patient wants a specialist referral resent and needs a school form completed this week.",
  },
];

const TEMPLATES = {
  balanced: {
    name: "Balanced GP template",
    description: "Handles routine admin and bookings while keeping moderate clinical issues inside human review.",
    hours: {
      businessCoverage: "overflow",
      overflowRings: "3",
      afterHoursMode: "triage-and-messages",
      routineAfterHours: "callback-task",
      handoffChannel: "task-board",
    },
    booking: {
      existingPatients: "auto-book",
      newPatients: "offer-open-clinicians",
      closedClinician: "approval-task",
      sameDayUrgent: "nurse-review",
      cancellations: "sms-reschedule",
    },
    safety: {
      tone: "calm",
      moderateAfterHours: "nurse-callback",
      urgentEscalation: "immediate-alert",
      resultsRelease: "staff-callback",
      pregnancyConcerns: "nurse-same-morning",
    },
    exceptions: {
      repeatScriptsAfterHours: "scripts-queue",
      controlledScripts: "staff-approval",
      paperwork: "admin-task",
      homeVisits: "staff-callback",
      workcover: "admin-review",
    },
    handoff: {
      detailLevel: "structured-brief",
      followUpTone: "warm",
    },
  },
  guardrails: {
    name: "Guardrail-heavy",
    description: "Uses more callbacks and approvals, with fewer promises made automatically.",
    hours: {
      businessCoverage: "overflow",
      overflowRings: "2",
      afterHoursMode: "messages-only",
      routineAfterHours: "structured-voicemail",
      handoffChannel: "manager-alert",
    },
    booking: {
      existingPatients: "callback-request",
      newPatients: "approval-for-all",
      closedClinician: "approval-task",
      sameDayUrgent: "staff-only",
      cancellations: "front-desk-task",
    },
    safety: {
      tone: "direct",
      moderateAfterHours: "urgent-care-advice",
      urgentEscalation: "immediate-alert",
      resultsRelease: "staff-only",
      pregnancyConcerns: "urgent-care-if-worse",
    },
    exceptions: {
      repeatScriptsAfterHours: "nurse-review",
      controlledScripts: "not-supported",
      paperwork: "callback-request",
      homeVisits: "manager-review",
      workcover: "admin-review",
    },
    handoff: {
      detailLevel: "full-checklist",
      followUpTone: "neutral",
    },
  },
  "staff-light": {
    name: "Staff-light",
    description: "Pushes more routine activity into NightWatch while still keeping locked safety boundaries.",
    hours: {
      businessCoverage: "every-call",
      overflowRings: "5",
      afterHoursMode: "triage-and-messages",
      routineAfterHours: "structured-voicemail",
      handoffChannel: "task-board",
    },
    booking: {
      existingPatients: "auto-book",
      newPatients: "offer-open-clinicians",
      closedClinician: "offer-alternatives",
      sameDayUrgent: "urgent-slot-request",
      cancellations: "sms-reschedule",
    },
    safety: {
      tone: "warm",
      moderateAfterHours: "morning-review",
      urgentEscalation: "open-alert",
      resultsRelease: "secure-message-normal-only",
      pregnancyConcerns: "nurse-same-morning",
    },
    exceptions: {
      repeatScriptsAfterHours: "scripts-queue",
      controlledScripts: "staff-approval",
      paperwork: "portal-message",
      homeVisits: "staff-callback",
      workcover: "callback-request",
    },
    handoff: {
      detailLevel: "structured-brief",
      followUpTone: "warm",
    },
  },
};

const NORTHSIDE_PROFILE = {
  name: "Northside Clinic",
  doctorCount: 7,
  frontDesk: "Busy front desk with limited admin staff",
};

function createNorthsideClinicians() {
  return [
    {
      id: "chen",
      name: "Dr Maya Chen",
      focus: "Women's health and family GP",
      newPatients: "open",
      bookingScope: "all-visits",
    },
    {
      id: "patel",
      name: "Dr Oliver Patel",
      focus: "Chronic disease management",
      newPatients: "closed",
      bookingScope: "existing-only",
    },
    {
      id: "ibrahim",
      name: "Dr Sarah Ibrahim",
      focus: "Mental health and adolescent care",
      newPatients: "approval",
      bookingScope: "all-visits",
    },
    {
      id: "wu",
      name: "Dr James Wu",
      focus: "Diabetes and complex care",
      newPatients: "closed",
      bookingScope: "existing-only",
    },
    {
      id: "morgan",
      name: "Dr Leah Morgan",
      focus: "Telehealth follow-up clinic",
      newPatients: "closed",
      bookingScope: "telehealth-follow-up-only",
    },
    {
      id: "evans",
      name: "Dr Tom Evans",
      focus: "General practice and men's health",
      newPatients: "open",
      bookingScope: "all-visits",
    },
    {
      id: "singh",
      name: "Dr Priya Singh",
      focus: "Women's health and shared antenatal care",
      newPatients: "approval",
      bookingScope: "all-visits",
    },
  ];
}

function buildTemplateConfig(templateKey) {
  const template = TEMPLATES[templateKey];
  return {
    templateKey,
    profile: { ...NORTHSIDE_PROFILE },
    hours: { ...template.hours },
    booking: { ...template.booking },
    safety: { ...template.safety },
    exceptions: { ...template.exceptions },
    handoff: { ...template.handoff },
    clinicians: createNorthsideClinicians(),
  };
}

const state = {
  activeTemplate: "balanced",
  config: buildTemplateConfig("balanced"),
  selectedScenarioId: SCENARIOS[0].id,
  scenarioFilter: "all",
};

const els = {
  metrics: document.querySelector("#metrics"),
  workflowStrip: document.querySelector("#workflowStrip"),
  templateBar: document.querySelector("#templateBar"),
  configStudio: document.querySelector("#configStudio"),
  policyPreview: document.querySelector("#policyPreview"),
  scenarioFilters: document.querySelector("#scenarioFilters"),
  scenarioList: document.querySelector("#scenarioList"),
  scenarioDetail: document.querySelector("#scenarioDetail"),
  handoffQueue: document.querySelector("#handoffQueue"),
  abstractionPanel: document.querySelector("#abstractionPanel"),
  planSummary: document.querySelector("#planSummary"),
  emptyStateTemplate: document.querySelector("#emptyStateTemplate"),
};

const voicemailInbox = createVoicemailInbox();

init();

function init() {
  bindEvents();
  voicemailInbox.init();
  render();
}

function bindEvents() {
  els.templateBar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-template]");
    if (!button) {
      return;
    }

    state.activeTemplate = button.dataset.template;
    state.config = buildTemplateConfig(state.activeTemplate);
    state.selectedScenarioId = SCENARIOS[0].id;
    render();
  });

  els.configStudio.addEventListener("change", (event) => {
    const target = event.target;

    if (target.dataset.path) {
      setByPath(state.config, target.dataset.path, target.value);
      render();
      return;
    }

    if (target.dataset.clinicianId && target.dataset.field) {
      const clinician = state.config.clinicians.find((item) => item.id === target.dataset.clinicianId);
      if (clinician) {
        clinician[target.dataset.field] = target.value;
        render();
      }
    }
  });

  els.scenarioFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) {
      return;
    }

    state.scenarioFilter = button.dataset.filter;
    render();
  });

  els.scenarioList.addEventListener("click", (event) => {
    const card = event.target.closest("[data-scenario-id]");
    if (!card) {
      return;
    }

    state.selectedScenarioId = card.dataset.scenarioId;
    render();
  });
}

function render() {
  const outcomes = SCENARIOS.map((scenario) => simulateScenario(scenario, state.config));
  const filteredOutcomes = getFilteredOutcomes(outcomes);
  ensureSelectedScenario(filteredOutcomes);

  renderTemplateBar();
  renderMetrics(outcomes);
  renderWorkflow();
  renderConfigStudio();
  renderPolicyPreview(outcomes);
  renderScenarioFilters();
  renderScenarioList(filteredOutcomes);
  renderScenarioDetail(outcomes);
  renderHandoffQueue(outcomes);
  renderAbstractionPanel(outcomes);
  renderPlanSummary();
  voicemailInbox.syncPolicyContext();
}

function renderTemplateBar() {
  els.templateBar.querySelectorAll("[data-template]").forEach((button) => {
    const isActive = button.dataset.template === state.activeTemplate;
    button.classList.toggle("button-primary", isActive);
    button.classList.toggle("button-secondary", !isActive);
  });
}

function renderMetrics(outcomes) {
  const automatedCount = outcomes.filter((item) => item.automatic && !item.handoff).length;
  const handoffCount = outcomes.filter((item) => item.handoff).length;
  const decisionCount = Object.keys(flattenConfig(state.config)).length;
  const cards = [
    {
      label: "Structured decisions",
      value: decisionCount,
      meta: "Captured through selects, templates, and clinician cards instead of bespoke setup notes",
    },
    {
      label: "Locked safety defaults",
      value: LOCKED_DEFAULTS.length,
      meta: "Shared guardrails that clinics do not need to redesign",
    },
    {
      label: "Auto-handled paths",
      value: `${automatedCount}/${SCENARIOS.length}`,
      meta: "Simulated call scenarios NightWatch can complete without staff handoff",
    },
    {
      label: "Staff handoff tasks",
      value: handoffCount,
      meta: "Structured approvals, callbacks, and escalations created automatically",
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
  const config = state.config;
  const descriptors = [
    TEMPLATES[state.activeTemplate].name,
    `${labelFor("hours.businessCoverage", config.hours.businessCoverage)} / ${labelFor(
      "hours.afterHoursMode",
      config.hours.afterHoursMode,
    )}`,
    `${labelFor("booking.newPatients", config.booking.newPatients)}`,
    `${countClinicians(config, "open")} open • ${countClinicians(config, "approval")} approval`,
    `${labelFor("safety.moderateAfterHours", config.safety.moderateAfterHours)}`,
    `${SCENARIOS.length} call paths compiled live`,
  ];

  els.workflowStrip.innerHTML = WORKFLOW_STEPS.map(
    (step, index) => `
      <article class="workflow-step">
        <small>Step ${index + 1}</small>
        <strong>${step.title}</strong>
        <p>${descriptors[index]}</p>
        <small>${step.helper}</small>
      </article>
    `,
  ).join("");
}

function renderConfigStudio() {
  const config = state.config;

  els.configStudio.innerHTML = `
    <section class="step-card">
      <div class="step-header">
        <div>
          <p class="step-label">Step 1</p>
          <h3>Operating model</h3>
        </div>
        <div class="chip-row">
          <span class="chip pill-accent">${config.profile.name}</span>
          <span class="chip">${config.profile.doctorCount} doctors</span>
        </div>
      </div>
      <p>Set where NightWatch begins and where staff take back over. This keeps scope clear without making the clinic translate architecture into rules.</p>
      <div class="step-grid">
        ${renderSelect(
          "Business-hours coverage",
          "hours.businessCoverage",
          config.hours.businessCoverage,
          OPTION_LABELS["hours.businessCoverage"],
          "Use overflow, every-call, or after-hours-only coverage.",
        )}
        ${renderSelect(
          "Overflow trigger",
          "hours.overflowRings",
          config.hours.overflowRings,
          OPTION_LABELS["hours.overflowRings"],
          "Shown to the practice manager the same way they think about phones: after how many rings should NightWatch answer?",
        )}
        ${renderSelect(
          "After-hours mode",
          "hours.afterHoursMode",
          config.hours.afterHoursMode,
          OPTION_LABELS["hours.afterHoursMode"],
          "Choose whether after-hours is triage, message capture, or urgent-only coverage.",
        )}
        ${renderSelect(
          "Routine after-hours outcome",
          "hours.routineAfterHours",
          config.hours.routineAfterHours,
          OPTION_LABELS["hours.routineAfterHours"],
          "What should happen to routine admin requests overnight?",
        )}
        ${renderSelect(
          "Primary handoff channel",
          "hours.handoffChannel",
          config.hours.handoffChannel,
          OPTION_LABELS["hours.handoffChannel"],
          "Where should NightWatch place the structured tasks it creates?",
        )}
      </div>
    </section>

    <section class="step-card">
      <div class="step-header">
        <div>
          <p class="step-label">Step 2</p>
          <h3>Booking and intake rules</h3>
        </div>
      </div>
      <p>Capture the practice's real booking boundaries instead of forcing someone from the clinic to write branching logic by hand.</p>
      <div class="step-grid">
        ${renderSelect(
          "Existing-patient bookings",
          "booking.existingPatients",
          config.booking.existingPatients,
          OPTION_LABELS["booking.existingPatients"],
          "Can NightWatch book for established patients on its own?",
        )}
        ${renderSelect(
          "New-patient intake",
          "booking.newPatients",
          config.booking.newPatients,
          OPTION_LABELS["booking.newPatients"],
          "What is the default path for new-patient callers?",
        )}
        ${renderSelect(
          "Requested clinician is closed",
          "booking.closedClinician",
          config.booking.closedClinician,
          OPTION_LABELS["booking.closedClinician"],
          "When a caller wants a clinician who is not open to new patients, what should NightWatch do first?",
        )}
        ${renderSelect(
          "Same-day urgent requests",
          "booking.sameDayUrgent",
          config.booking.sameDayUrgent,
          OPTION_LABELS["booking.sameDayUrgent"],
          "How should business-hours urgent booking requests be expressed?",
        )}
        ${renderSelect(
          "Cancellations and reschedules",
          "booking.cancellations",
          config.booking.cancellations,
          OPTION_LABELS["booking.cancellations"],
          "NightWatch can reschedule automatically or create staff work.",
        )}
      </div>
    </section>

    <section class="step-card">
      <div class="step-header">
        <div>
          <p class="step-label">Step 3</p>
          <h3>Clinician-specific rules</h3>
        </div>
      </div>
      <p>Northside thinks in doctors, not policy trees. Each clinician gets a small, legible configuration card.</p>
      <div class="clinician-grid">
        ${config.clinicians.map(renderClinicianCard).join("")}
      </div>
    </section>

    <section class="step-card">
      <div class="step-header">
        <div>
          <p class="step-label">Step 4</p>
          <h3>Safety boundaries and tone</h3>
        </div>
        <span class="chip pill-danger">Emergency behavior locked</span>
      </div>
      <p>NightWatch keeps hard safety defaults fixed, while the clinic chooses how softer edge cases and callback promises should feel.</p>
      <div class="step-grid">
        ${renderSelect(
          "Conversation tone",
          "safety.tone",
          config.safety.tone,
          OPTION_LABELS["safety.tone"],
          "How should NightWatch sound when it needs to de-escalate or reassure?",
        )}
        ${renderSelect(
          "Moderate after-hours clinical issues",
          "safety.moderateAfterHours",
          config.safety.moderateAfterHours,
          OPTION_LABELS["safety.moderateAfterHours"],
          "This handles rashes, wound issues, and non-emergency symptoms.",
        )}
        ${renderSelect(
          "Urgent escalation alert timing",
          "safety.urgentEscalation",
          config.safety.urgentEscalation,
          OPTION_LABELS["safety.urgentEscalation"],
          "Should NightWatch alert the clinic immediately or at opening?",
        )}
        ${renderSelect(
          "Results request policy",
          "safety.resultsRelease",
          config.safety.resultsRelease,
          OPTION_LABELS["safety.resultsRelease"],
          "NightWatch can help with normal results, but only within safe boundaries.",
        )}
        ${renderSelect(
          "Pregnancy concern routing",
          "safety.pregnancyConcerns",
          config.safety.pregnancyConcerns,
          OPTION_LABELS["safety.pregnancyConcerns"],
          "Keep this simple for practice managers while preserving the clinical line.",
        )}
      </div>
    </section>

    <section class="step-card">
      <div class="step-header">
        <div>
          <p class="step-label">Step 5</p>
          <h3>Edge cases and handoff shape</h3>
        </div>
      </div>
      <p>Edge cases stay templated. The clinic chooses from repeated patterns instead of writing custom logic in prose.</p>
      <div class="step-grid">
        ${renderSelect(
          "Repeat scripts after hours",
          "exceptions.repeatScriptsAfterHours",
          config.exceptions.repeatScriptsAfterHours,
          OPTION_LABELS["exceptions.repeatScriptsAfterHours"],
          "Avoid bespoke rule-writing by choosing the overnight pattern once.",
        )}
        ${renderSelect(
          "Controlled script requests",
          "exceptions.controlledScripts",
          config.exceptions.controlledScripts,
          OPTION_LABELS["exceptions.controlledScripts"],
          "NightWatch can collect context but should not silently promise these.",
        )}
        ${renderSelect(
          "Paperwork and referral requests",
          "exceptions.paperwork",
          config.exceptions.paperwork,
          OPTION_LABELS["exceptions.paperwork"],
          "Where should forms, letters, and referral requests land?",
        )}
        ${renderSelect(
          "Home visit requests",
          "exceptions.homeVisits",
          config.exceptions.homeVisits,
          OPTION_LABELS["exceptions.homeVisits"],
          "Home visits are uncommon but predictable enough to template.",
        )}
        ${renderSelect(
          "WorkCover or insurer requests",
          "exceptions.workcover",
          config.exceptions.workcover,
          OPTION_LABELS["exceptions.workcover"],
          "Keep insurer workflows out of the main booking path.",
        )}
        ${renderSelect(
          "Staff handoff detail level",
          "handoff.detailLevel",
          config.handoff.detailLevel,
          OPTION_LABELS["handoff.detailLevel"],
          "Choose whether staff receive a brief, full checklist, or clinical summary.",
        )}
        ${renderSelect(
          "Callback promise style",
          "handoff.followUpTone",
          config.handoff.followUpTone,
          OPTION_LABELS["handoff.followUpTone"],
          "How should NightWatch phrase what happens next when humans need to take over?",
        )}
      </div>
    </section>
  `;
}

function renderPolicyPreview(outcomes) {
  const coverage = buildCoverageSummary(state.config, outcomes);
  const clinicianGroups = groupClinicians(state.config.clinicians);
  const requiredFields = getRequiredFields(state.config.handoff.detailLevel);
  const modifiedCount = getModifiedFieldCount();

  els.policyPreview.innerHTML = `
    <div class="preview-stack">
      <section class="preview-card">
        <div class="detail-head">
          <div>
            <p class="section-label">Live policy</p>
            <h3>${state.config.profile.name}</h3>
          </div>
          <div class="chip-row">
            <span class="chip pill-accent">${TEMPLATES[state.activeTemplate].name}</span>
            <span class="chip">${modifiedCount} live edits</span>
          </div>
        </div>
        <p>${TEMPLATES[state.activeTemplate].description}</p>
        <div class="callout">
          <strong>Why this matters</strong>
          <span class="muted">NightWatch is not asking Northside to describe systems. It is asking the clinic to choose operating patterns it already understands.</span>
        </div>
      </section>

      <section class="preview-card">
        <h3>Responsibility map</h3>
        <div class="split-list">
          <div class="split-block">
            <h4>NightWatch owns</h4>
            <ul>
              ${coverage.owned.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="split-block">
            <h4>NightWatch hands off</h4>
            <ul>
              ${coverage.handoff.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="split-block">
            <h4>Never automated</h4>
            <ul>
              ${coverage.never.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      <section class="preview-card">
        <h3>Hours and behavior matrix</h3>
        <div class="matrix">
          <div class="matrix-row">
            <div>
              <strong>Business hours</strong>
              <span>${labelFor("hours.businessCoverage", state.config.hours.businessCoverage)}</span>
            </div>
            <div>
              <strong>Existing appointments</strong>
              <span>${labelFor("booking.existingPatients", state.config.booking.existingPatients)}</span>
            </div>
            <div>
              <strong>Same-day urgent</strong>
              <span>${labelFor("booking.sameDayUrgent", state.config.booking.sameDayUrgent)}</span>
            </div>
          </div>
          <div class="matrix-row">
            <div>
              <strong>After hours</strong>
              <span>${labelFor("hours.afterHoursMode", state.config.hours.afterHoursMode)}</span>
            </div>
            <div>
              <strong>Routine overnight calls</strong>
              <span>${labelFor("hours.routineAfterHours", state.config.hours.routineAfterHours)}</span>
            </div>
            <div>
              <strong>Moderate symptoms</strong>
              <span>${labelFor("safety.moderateAfterHours", state.config.safety.moderateAfterHours)}</span>
            </div>
          </div>
          <div class="matrix-row">
            <div>
              <strong>Results requests</strong>
              <span>${labelFor("safety.resultsRelease", state.config.safety.resultsRelease)}</span>
            </div>
            <div>
              <strong>Repeat scripts</strong>
              <span>${labelFor(
                "exceptions.repeatScriptsAfterHours",
                state.config.exceptions.repeatScriptsAfterHours,
              )}</span>
            </div>
            <div>
              <strong>Task delivery</strong>
              <span>${labelFor("hours.handoffChannel", state.config.hours.handoffChannel)}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="preview-card">
        <h3>Clinician access map</h3>
        <div class="matrix">
          <div class="clinician-row">
            <div>
              <strong>Open to new patients</strong>
              <span>${clinicianGroups.open || "None"}</span>
            </div>
            <div>
              <strong>Approval required</strong>
              <span>${clinicianGroups.approval || "None"}</span>
            </div>
            <div>
              <strong>Closed to new patients</strong>
              <span>${clinicianGroups.closed || "None"}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="preview-card">
        <h3>Locked defaults and handoff schema</h3>
        <div class="split-list">
          <div class="split-block">
            <h4>Locked defaults</h4>
            <ul>
              ${LOCKED_DEFAULTS.map((item) => `<li><strong>${item.title}:</strong> ${item.detail}</li>`).join("")}
            </ul>
          </div>
          <div class="split-block">
            <h4>Every generated handoff includes</h4>
            <ul>
              ${requiredFields.map((field) => `<li>${field}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderScenarioFilters() {
  els.scenarioFilters.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === state.scenarioFilter);
  });
}

function renderScenarioList(outcomes) {
  if (outcomes.length === 0) {
    els.scenarioList.innerHTML = "";
    els.scenarioList.append(els.emptyStateTemplate.content.cloneNode(true));
    return;
  }

  els.scenarioList.innerHTML = outcomes
    .map((outcome) => {
      const isSelected = outcome.id === state.selectedScenarioId;
      return `
        <article class="scenario-card ${isSelected ? "selected" : ""}" data-scenario-id="${outcome.id}" tabindex="0">
          <div class="scenario-head">
            <div>
              <p class="section-label">${formatScenarioTime(outcome.time)} • ${outcome.intentLabel}</p>
              <h3>${outcome.title}</h3>
            </div>
            <div class="chip-row">
              ${renderPill(outcome.outcomeLabel, outcome.toneClass)}
              ${outcome.handoff ? renderPill("Handoff", "pill-warm") : renderPill("No handoff", "pill-success")}
            </div>
          </div>
          <p>${outcome.summary}</p>
          <div class="badge-row">
            <span class="badge">${outcome.patientPromise}</span>
            <span class="badge">${outcome.owner}</span>
            <span class="badge">${outcome.priority}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderScenarioDetail(outcomes) {
  const selected = outcomes.find((item) => item.id === state.selectedScenarioId);
  if (!selected) {
    els.scenarioDetail.innerHTML = `
      <div class="detail-card empty-state">
        <h3>Select a scenario</h3>
        <p>The generated behavior for that call will appear here.</p>
      </div>
    `;
    return;
  }

  els.scenarioDetail.innerHTML = `
    <div class="detail-card">
      <div class="detail-head">
        <div>
          <p class="section-label">${formatScenarioTime(selected.time)} • ${selected.intentLabel}</p>
          <h3>${selected.title}</h3>
        </div>
        <div class="chip-row">
          ${renderPill(selected.outcomeLabel, selected.toneClass)}
          ${renderPill(selected.owner, "pill-accent")}
        </div>
      </div>

      <p>${selected.summary}</p>

      <div class="detail-grid">
        <div class="detail-field">
          <span>What NightWatch does</span>
          <strong>${selected.automationAction}</strong>
        </div>
        <div class="detail-field">
          <span>What the caller hears</span>
          <strong>${selected.patientPromise}</strong>
        </div>
        <div class="detail-field">
          <span>Staff owner</span>
          <strong>${selected.owner}</strong>
        </div>
        <div class="detail-field">
          <span>Priority</span>
          <strong>${selected.priority}</strong>
        </div>
      </div>

      <div class="detail-artifact">
        <h4>Structured artifact</h4>
        <p>${selected.staffArtifact}</p>
      </div>

      <div class="split-list">
        <div class="split-block">
          <h4>Why this happened</h4>
          <ul>
            ${selected.reasons.map((reason) => `<li>${reason}</li>`).join("")}
          </ul>
        </div>
        <div class="split-block">
          <h4>Tradeoff</h4>
          <p>${selected.tradeoff}</p>
        </div>
      </div>
    </div>
  `;
}

function renderHandoffQueue(outcomes) {
  const queueItems = outcomes
    .filter((item) => item.handoff)
    .sort(
      (a, b) =>
        PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority] ||
        a.owner.localeCompare(b.owner),
    );

  if (queueItems.length === 0) {
    els.handoffQueue.innerHTML = `<div class="empty-state"><h3>No handoffs generated</h3><p>This configuration resolves every simulated scenario without a staff task.</p></div>`;
    return;
  }

  els.handoffQueue.innerHTML = queueItems
    .map((item) => {
      const requiredFields = getRequiredFields(state.config.handoff.detailLevel).join(", ");
      return `
        <article class="queue-card">
          <div class="queue-head">
            <div>
              <p class="section-label">${formatScenarioTime(item.time)} • ${item.intentLabel}</p>
              <h3>${item.handoff.title}</h3>
            </div>
            <div class="chip-row">
              ${renderPill(item.priority, item.priority === "Immediate" ? "pill-danger" : "pill-warm")}
              ${renderPill(item.owner, "pill-accent")}
            </div>
          </div>
          <p>${item.handoff.summary}</p>
          <div class="queue-columns">
            <div class="queue-column">
              <span>Owner</span>
              <strong>${item.owner}</strong>
            </div>
            <div class="queue-column">
              <span>SLA</span>
              <strong>${item.handoff.sla}</strong>
            </div>
            <div class="queue-column">
              <span>Lane</span>
              <strong>${item.handoff.channel}</strong>
            </div>
            <div class="queue-column">
              <span>Reason</span>
              <strong>${item.outcomeLabel}</strong>
            </div>
          </div>
          <div class="queue-note">Required fields: ${requiredFields}</div>
        </article>
      `;
    })
    .join("");
}

function renderAbstractionPanel(outcomes) {
  const automatedCount = outcomes.filter((item) => item.automatic).length;
  const customizations = describeCustomizations();

  els.abstractionPanel.innerHTML = `
    <div class="abstraction-stack">
      <section class="abstraction-card">
        <p class="section-label">Scaling lens</p>
        <h3>What was standardized</h3>
        <ul class="list">
          ${STANDARDIZED_SURFACES.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="abstraction-card">
        <h3>What remained configurable</h3>
        <ul class="list">
          ${CONFIGURABLE_SURFACES.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="abstraction-card">
        <h3>Northside-specific choices now captured</h3>
        <ul class="list">
          ${customizations.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </section>

      <section class="abstraction-card">
        <h3>Usability tradeoff</h3>
        <p>NightWatch does not expose unlimited custom branching. Instead it narrows the clinic into repeated patterns, then lets staff preview behavior against realistic calls before go-live.</p>
        <div class="callout">
          <strong>Self-serve effect</strong>
          <span class="muted">${automatedCount} of ${SCENARIOS.length} sample calls are fully handled by the current configuration, while the rest land in named staff lanes with consistent artifacts.</span>
        </div>
      </section>
    </div>
  `;
}

function renderPlanSummary() {
  const modifiedCount = getModifiedFieldCount();
  els.planSummary.textContent =
    modifiedCount === 0
      ? `Using ${TEMPLATES[state.activeTemplate].name}. No clinic-specific edits beyond the starter template yet.`
      : `Using ${TEMPLATES[state.activeTemplate].name}. ${modifiedCount} clinic-specific edits made so far.`;
}

function simulateScenario(scenario, config) {
  if (scenario.intent === "emergency") {
    return buildEmergencyOutcome(scenario, config);
  }

  if (scenario.time === "business" && config.hours.businessCoverage === "after-hours-only") {
    return buildFrontDeskOutcome(
      scenario,
      "Business-hours calls stay with the front desk because NightWatch is configured for after-hours only.",
      "Front desk",
      "Routine",
    );
  }

  switch (scenario.intent) {
    case "new-patient-specific":
      return simulateSpecificClinicianRequest(scenario, config);
    case "new-patient-open":
      return simulateOpenNewPatientRequest(scenario, config);
    case "same-day-urgent":
      return simulateSameDayUrgent(scenario, config);
    case "cancellation":
      return simulateCancellation(scenario, config);
    case "repeat-script":
      return simulateRepeatScript(scenario, config);
    case "moderate-clinical":
      return simulateModerateClinical(scenario, config);
    case "results-normal":
      return simulateResults(scenario, config);
    case "home-visit":
      return simulateHomeVisit(scenario, config);
    case "paperwork":
      return simulatePaperwork(scenario, config);
    default:
      return buildFrontDeskOutcome(
        scenario,
        "No automated path matched, so NightWatch created a general callback task.",
        "Front desk",
        "Routine",
      );
  }
}

function simulateSpecificClinicianRequest(scenario, config) {
  const clinician = getClinician(config, "patel");
  const alternatives = getCliniciansByStatus(config, "open");
  const reasons = [
    `${clinician.name} is ${labelFor("clinician.newPatients", clinician.newPatients).toLowerCase()}.`,
    `Northside's default new-patient policy is ${labelFor(
      "booking.newPatients",
      config.booking.newPatients,
    ).toLowerCase()}.`,
  ];

  if (config.booking.newPatients === "no-new-patients") {
    reasons.push("The clinic has chosen not to onboard new patients automatically.");
    return buildOutcome(scenario, {
      intentLabel: "New patient request",
      outcomeLabel: "Manual follow-up only",
      toneClass: "pill-warning",
      owner: "Front desk",
      priority: "Before lunch",
      automatic: false,
      automationAction:
        "NightWatch explains that new-patient intake is manual and captures the caller's details for staff.",
      patientPromise: toneLine(config, "We will have the front desk review this and call you back."),
      staffArtifact:
        "A front-desk intake task is created with preferred callback window and requested clinician.",
      handoff: buildHandoff("Review new-patient request", "Before lunch", config),
      reasons,
      tradeoff:
        "This keeps control with staff but means every new-patient lead becomes manual work.",
    });
  }

  if (clinician.newPatients === "closed") {
    if (config.booking.closedClinician === "offer-alternatives") {
      reasons.push("Northside prefers alternatives before asking staff to approve a closed clinician.");
      return buildOutcome(scenario, {
        intentLabel: "New patient request",
        outcomeLabel: "Offer alternatives",
        toneClass: "pill-success",
        owner: "NightWatch",
        priority: "Routine",
        automatic: true,
        automationAction: `NightWatch offers ${alternatives.slice(0, 2).join(" or ")} instead of sending staff an approval task.`,
        patientPromise: toneLine(
          config,
          `${clinician.name} is not taking new patients, but I can offer another available GP right now.`,
        ),
        staffArtifact: "No staff task is created unless the caller declines every available option.",
        reasons,
        tradeoff:
          "This reduces staff load, but some patients who strongly prefer one clinician may still need a manual callback later.",
      });
    }

    reasons.push("Northside wants a named approval task when a caller asks for a closed clinician.");
    return buildOutcome(scenario, {
      intentLabel: "New patient request",
      outcomeLabel: "Approval required",
      toneClass: "pill-warm",
      owner: "Front desk",
      priority: "Before lunch",
      automatic: false,
      automationAction:
        "NightWatch captures the reason for requesting Dr Patel and creates an approval-ready task for staff.",
      patientPromise: toneLine(
        config,
        "I will pass this to the clinic team so they can confirm whether Dr Patel can accept you.",
      ),
      staffArtifact:
        "Structured approval task with caller preference, callback number, and alternate-clinician willingness.",
      handoff: buildHandoff("Approve or redirect Dr Patel request", "Before lunch", config),
      reasons,
      tradeoff:
        "The clinic retains control over restricted clinicians, but this path intentionally creates human work.",
    });
  }

  reasons.push("The requested clinician is configured to accept new patients.");
  return buildOutcome(scenario, {
    intentLabel: "New patient request",
    outcomeLabel: "Book automatically",
    toneClass: "pill-success",
    owner: "NightWatch",
    priority: "Routine",
    automatic: true,
    automationAction: "NightWatch completes intake and offers available new-patient slots live.",
    patientPromise: toneLine(config, "I can offer the next available appointment now."),
    staffArtifact: "No handoff needed unless the patient asks for something outside standard intake.",
    reasons,
    tradeoff:
      "This is the lowest-friction path for patients, but only works because the clinic has already approved the boundary.",
  });
}

function simulateOpenNewPatientRequest(scenario, config) {
  const openClinicians = getCliniciansByStatus(config, "open");
  const reasons = [
    "Caller is flexible about which GP they see.",
    `There are ${openClinicians.length} clinicians currently accepting new patients.`,
  ];

  if (config.booking.newPatients === "approval-for-all") {
    reasons.push("Northside has chosen to review every new-patient request before booking.");
    return buildOutcome(scenario, {
      intentLabel: "New patient request",
      outcomeLabel: "Approval required",
      toneClass: "pill-warm",
      owner: "Front desk",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch collects intake details but does not book until the clinic approves the patient.",
      patientPromise: toneLine(config, "I will send this to the clinic team so they can confirm the right clinician."),
      staffArtifact:
        "A new-patient review task is created with preferred times, presenting need, and callback number.",
      handoff: buildHandoff("Review flexible new-patient intake", "Routine", config),
      reasons,
      tradeoff:
        "This preserves tighter control, but gives up the speed benefit of template-based intake.",
    });
  }

  if (config.booking.newPatients === "no-new-patients" || openClinicians.length === 0) {
    reasons.push("There is no currently available automated new-patient path.");
    return buildOutcome(scenario, {
      intentLabel: "New patient request",
      outcomeLabel: "Waitlist or callback",
      toneClass: "pill-warning",
      owner: "Front desk",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch captures the request and creates a waitlist or callback task for staff.",
      patientPromise: toneLine(config, "The clinic team will review availability and contact you."),
      staffArtifact: "Waitlist task with requested times and intake reason.",
      handoff: buildHandoff("Review new-patient capacity", "Routine", config),
      reasons,
      tradeoff:
        "This avoids overpromising capacity, but means more manual intake during busy periods.",
    });
  }

  reasons.push("NightWatch can route to open clinicians without extra staff approval.");
  return buildOutcome(scenario, {
    intentLabel: "New patient request",
    outcomeLabel: "Book automatically",
    toneClass: "pill-success",
    owner: "NightWatch",
    priority: "Routine",
    automatic: true,
    automationAction: `NightWatch offers the next available slots with ${openClinicians.join(", ")}.`,
    patientPromise: toneLine(config, "I can offer the first available appointment with a GP taking new patients."),
    staffArtifact: "No staff task created unless the caller requests a clinician outside policy.",
    reasons,
    tradeoff:
      "This is where standard templates create the biggest onboarding win: one choice unlocks a repeatable intake path.",
  });
}

function simulateSameDayUrgent(scenario, config) {
  const reasons = [
    "Caller is asking for a same-day appointment because of an active symptom.",
    `Northside has chosen ${labelFor(
      "booking.sameDayUrgent",
      config.booking.sameDayUrgent,
    ).toLowerCase()} for same-day urgency.`,
  ];

  if (config.booking.sameDayUrgent === "urgent-slot-request") {
    reasons.push("NightWatch is allowed to create a same-day slot request without promising an exact booking.");
    return buildOutcome(scenario, {
      intentLabel: "Same-day urgent request",
      outcomeLabel: "Same-day slot request",
      toneClass: "pill-warm",
      owner: "Nurse triage",
      priority: "Before lunch",
      automatic: false,
      automationAction:
        "NightWatch captures the symptom summary and pushes a same-day slot request into the nurse lane.",
      patientPromise: toneLine(config, "I will ask the clinic to review a same-day slot for you and call back shortly."),
      staffArtifact:
        "Nurse-facing urgent slot request with symptom summary, patient age group, and callback target.",
      handoff: buildHandoff("Review same-day fever request", "Before lunch", config),
      reasons,
      tradeoff:
        "This speeds the queue while avoiding unsafe promises about urgent availability.",
    });
  }

  if (config.booking.sameDayUrgent === "staff-only") {
    reasons.push("Northside wants same-day symptomatic requests to stay with staff entirely.");
    return buildOutcome(scenario, {
      intentLabel: "Same-day urgent request",
      outcomeLabel: "Manual staff triage",
      toneClass: "pill-warning",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch records the presenting issue and hands the request to staff without proposing a slot.",
      patientPromise: toneLine(config, "The clinic team needs to assess this and will call you back as soon as possible."),
      staffArtifact: "Urgent callback task routed directly to nurse triage.",
      handoff: buildHandoff("Urgent child fever callback", "Before opening", config),
      reasons,
      tradeoff:
        "This is safer for complex clinical judgment, but it creates more live follow-up pressure on staff.",
    });
  }

  reasons.push("Nurse review is the default safe middle ground for active symptoms.");
  return buildOutcome(scenario, {
    intentLabel: "Same-day urgent request",
    outcomeLabel: "Nurse review",
    toneClass: "pill-warm",
    owner: "Nurse triage",
    priority: "Before opening",
    automatic: false,
    automationAction:
      "NightWatch creates a same-day nurse review task instead of booking directly into the diary.",
    patientPromise: toneLine(config, "A nurse will review this promptly and help decide the right next step."),
    staffArtifact: "Structured nurse task with symptom age context and same-day request flag.",
    handoff: buildHandoff("Nurse review for same-day fever", "Before opening", config),
    reasons,
    tradeoff:
      "This keeps the clinical line safe while still removing transcript review and callback triage from the front desk.",
  });
}

function simulateCancellation(scenario, config) {
  const reasons = [
    `Northside uses ${labelFor(
      "booking.cancellations",
      config.booking.cancellations,
    ).toLowerCase()} for cancellations.`,
  ];

  if (config.booking.cancellations === "front-desk-task") {
    reasons.push("The clinic wants staff to own rebooking, even when cancellation itself is straightforward.");
    return buildOutcome(scenario, {
      intentLabel: "Cancellation",
      outcomeLabel: "Front-desk callback",
      toneClass: "pill-warm",
      owner: "Front desk",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch releases the current booking request and creates a rebooking task for the front desk.",
      patientPromise: toneLine(config, "I will let the front desk know you need new times by text."),
      staffArtifact: "Front-desk rebooking task with original appointment and patient preference.",
      handoff: buildHandoff("Cancel and rebook appointment", "Routine", config),
      reasons,
      tradeoff:
        "This is conservative, but it means staff still spend time on a low-risk workflow.",
    });
  }

  if (config.booking.cancellations === "voicemail") {
    reasons.push("Cancellations are being funneled into structured voicemail-style work items.");
    return buildOutcome(scenario, {
      intentLabel: "Cancellation",
      outcomeLabel: "Structured voicemail task",
      toneClass: "pill-warning",
      owner: "Front desk",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch captures the cancellation request and queues it for the next available admin pass.",
      patientPromise: toneLine(config, "I have saved your request and the team will send options once they review it."),
      staffArtifact: "Voicemail-style admin task with appointment ID and preferred reschedule channel.",
      handoff: buildHandoff("Process cancellation request", "Routine", config),
      reasons,
      tradeoff:
        "This reduces live complexity, but it slows a task that could otherwise be completed instantly.",
    });
  }

  reasons.push("NightWatch can safely handle low-risk cancellations end to end.");
  return buildOutcome(scenario, {
    intentLabel: "Cancellation",
    outcomeLabel: "Reschedule automatically",
    toneClass: "pill-success",
    owner: "NightWatch",
    priority: "Routine",
    automatic: true,
    automationAction:
      "NightWatch confirms the cancellation and sends an SMS with alternate appointment options.",
    patientPromise: toneLine(config, "I have cancelled that booking and sent new options by text."),
    staffArtifact: "No staff task required unless the patient rejects the offered times.",
    reasons,
    tradeoff:
      "This is fast and low-effort, but only works because the clinic accepted a tight automation boundary.",
  });
}

function simulateRepeatScript(scenario, config) {
  const afterHoursMode = state.config.hours.afterHoursMode;
  const reasons = [
    `After hours is configured as ${labelFor(
      "hours.afterHoursMode",
      afterHoursMode,
    ).toLowerCase()}.`,
    `Repeat scripts follow ${labelFor(
      "exceptions.repeatScriptsAfterHours",
      config.exceptions.repeatScriptsAfterHours,
    ).toLowerCase()}.`,
  ];

  if (config.exceptions.repeatScriptsAfterHours === "not-supported") {
    reasons.push("NightWatch should not promise overnight script turnaround.");
    return buildOutcome(scenario, {
      intentLabel: "Repeat script",
      outcomeLabel: "Morning callback only",
      toneClass: "pill-warning",
      owner: "Scripts queue",
      priority: "Before lunch",
      automatic: false,
      automationAction:
        "NightWatch records the request but tells the caller the clinic must assess it during business hours.",
      patientPromise: toneLine(config, "I can pass this on for review when the clinic opens, but I cannot promise a script overnight."),
      staffArtifact: "Scripts task with medication name, remaining supply, and morning callback window.",
      handoff: buildHandoff("Review after-hours repeat script", "Before lunch", config),
      reasons,
      tradeoff:
        "This avoids unsafe promises, but it can feel less convenient for stable repeat-prescription requests.",
    });
  }

  if (config.exceptions.repeatScriptsAfterHours === "nurse-review") {
    reasons.push("Northside wants clinically aware review before the scripts queue acts.");
    return buildOutcome(scenario, {
      intentLabel: "Repeat script",
      outcomeLabel: "Nurse review",
      toneClass: "pill-warm",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch creates an opening-time nurse review instead of sending directly to scripts.",
      patientPromise: toneLine(config, "A nurse will review this at opening and the clinic will update you."),
      staffArtifact: "Medication review task with remaining supply and continuity risk.",
      handoff: buildHandoff("Nurse review for repeat script", "Before opening", config),
      reasons,
      tradeoff:
        "This catches edge cases earlier, but pushes more routine script work into clinical queues.",
    });
  }

  reasons.push("NightWatch can safely queue routine repeat scripts for the morning scripts lane.");
  return buildOutcome(scenario, {
    intentLabel: "Repeat script",
    outcomeLabel: "Scripts queue task",
    toneClass: "pill-warm",
    owner: "Scripts queue",
    priority: "Before opening",
    automatic: false,
    automationAction:
      "NightWatch captures the request, confirms the clinic will review it in the morning, and routes it to the scripts queue.",
    patientPromise: toneLine(config, "I have sent this to the scripts queue for morning review."),
    staffArtifact: "Structured scripts task with medication, urgency, and callback number.",
    handoff: buildHandoff("Morning scripts queue review", "Before opening", config),
    reasons,
    tradeoff:
      "This still needs human review, but it removes overnight listening and manual extraction work.",
  });
}

function simulateResults(scenario, config) {
  const reasons = [
    `Results requests follow ${labelFor(
      "safety.resultsRelease",
      config.safety.resultsRelease,
    ).toLowerCase()}.`,
    "This sample call is flagged as clearly normal results only.",
  ];

  if (config.safety.resultsRelease === "secure-message-normal-only") {
    reasons.push("NightWatch is allowed to resolve clearly normal results without a callback.");
    return buildOutcome(scenario, {
      intentLabel: "Results request",
      outcomeLabel: "Secure message sent",
      toneClass: "pill-success",
      owner: "NightWatch",
      priority: "Routine",
      automatic: true,
      automationAction:
        "NightWatch sends the approved normal-results summary through the clinic's secure messaging path.",
      patientPromise: toneLine(config, "I have sent the normal result update securely now."),
      staffArtifact: "No staff task created unless the patient asks follow-up questions.",
      reasons,
      tradeoff:
        "This removes easy callbacks, but depends on a very tight definition of what counts as obviously normal.",
    });
  }

  reasons.push("Northside wants staff to own results callbacks.");
  return buildOutcome(scenario, {
    intentLabel: "Results request",
    outcomeLabel: "Staff callback task",
    toneClass: "pill-warm",
    owner: "Front desk",
    priority: "Before lunch",
    automatic: false,
    automationAction:
      "NightWatch captures the preferred callback window and routes the results request to staff.",
    patientPromise: toneLine(config, "The clinic team will call you back with the update."),
    staffArtifact: "Results callback task with preferred time and result type tag.",
    handoff: buildHandoff("Return normal results call", "Before lunch", config),
    reasons,
    tradeoff:
      "This is conservative and easy to trust, but it leaves a common low-risk workflow on staff desks.",
  });
}

function simulateModerateClinical(scenario, config) {
  const reasons = [
    `After hours is configured as ${labelFor(
      "hours.afterHoursMode",
      config.hours.afterHoursMode,
    ).toLowerCase()}.`,
    `Moderate clinical issues follow ${labelFor(
      "safety.moderateAfterHours",
      config.safety.moderateAfterHours,
    ).toLowerCase()}.`,
  ];

  if (config.hours.afterHoursMode === "messages-only") {
    reasons.push("Northside has chosen message capture rather than live after-hours clinical handling.");
    return buildOutcome(scenario, {
      intentLabel: "Moderate clinical issue",
      outcomeLabel: "Morning nurse task",
      toneClass: "pill-warning",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch records the symptom summary and creates an opening-time nurse callback task.",
      patientPromise: toneLine(config, "I have logged this for nurse review as soon as the clinic opens."),
      staffArtifact: "Structured nurse callback task with symptom progression and callback target.",
      handoff: buildHandoff("Morning review for spreading rash", "Before opening", config),
      reasons,
      tradeoff:
        "This keeps after-hours handling simple, but gives up any softer same-night guidance short of emergency redirection.",
    });
  }

  if (config.hours.afterHoursMode === "urgent-only") {
    reasons.push("NightWatch is only handling urgent after-hours calls live, so moderate issues are not fully worked in real time.");
    return buildOutcome(scenario, {
      intentLabel: "Moderate clinical issue",
      outcomeLabel: "Urgent care advice + task",
      toneClass: "pill-warm",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch gives a conservative care-if-worse message and creates a nurse review task for opening.",
      patientPromise: toneLine(
        config,
        "If symptoms worsen tonight, seek urgent care. Otherwise the clinic will review this first thing in the morning.",
      ),
      staffArtifact: "Opening-time nurse task with explicit overnight safety note.",
      handoff: buildHandoff("Review moderate after-hours clinical call", "Before opening", config),
      reasons,
      tradeoff:
        "This keeps the after-hours footprint tight, but it pushes moderate issues back to the clinic rather than resolving them live.",
    });
  }

  if (config.safety.moderateAfterHours === "urgent-care-advice") {
    reasons.push("Northside prefers stronger overnight guidance for moderate symptoms.");
    return buildOutcome(scenario, {
      intentLabel: "Moderate clinical issue",
      outcomeLabel: "Urgent care advice",
      toneClass: "pill-warning",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch advises urgent care if symptoms worsen and queues a nurse callback for the morning.",
      patientPromise: toneLine(
        config,
        "If the rash or swelling worsens tonight, please seek urgent care. The clinic will also review this at opening.",
      ),
      staffArtifact: "Nurse callback task with worsening-symptom warning already communicated.",
      handoff: buildHandoff("Nurse callback for rash escalation", "Before opening", config),
      reasons,
      tradeoff:
        "This is safer and clearer overnight, but it is more conservative than some clinics may want for routine follow-up issues.",
    });
  }

  if (config.safety.moderateAfterHours === "morning-review") {
    reasons.push("Northside is willing to queue moderate symptoms for morning review without a stronger overnight callback promise.");
    return buildOutcome(scenario, {
      intentLabel: "Moderate clinical issue",
      outcomeLabel: "Morning review",
      toneClass: "pill-warm",
      owner: "Nurse triage",
      priority: "Before opening",
      automatic: false,
      automationAction:
        "NightWatch records the issue and creates a morning review task without offering same-night clinical follow-up.",
      patientPromise: toneLine(config, "The clinic will review this first thing in the morning."),
      staffArtifact: "Morning review task with symptom progression and callback request.",
      handoff: buildHandoff("Morning review for moderate clinical call", "Before opening", config),
      reasons,
      tradeoff:
        "This reduces after-hours work, but it gives callers less reassurance than a nurse-callback path.",
    });
  }

  reasons.push("NightWatch is allowed to triage moderate after-hours issues into a first-thing nurse callback.");
  return buildOutcome(scenario, {
    intentLabel: "Moderate clinical issue",
    outcomeLabel: "Nurse callback",
    toneClass: "pill-warm",
    owner: "Nurse triage",
    priority: "Before opening",
    automatic: false,
    automationAction:
      "NightWatch captures the clinical summary and promises a same-morning nurse callback.",
    patientPromise: toneLine(config, "A nurse will review this and call you back when the clinic opens."),
    staffArtifact: "Opening-time nurse callback task with progression since telehealth noted.",
    handoff: buildHandoff("Nurse callback for spreading rash", "Before opening", config),
    reasons,
    tradeoff:
      "This is the middle ground between full overnight clinical handling and passive message capture.",
  });
}

function simulateHomeVisit(scenario, config) {
  const reasons = [
    `Home visits are routed as ${labelFor(
      "exceptions.homeVisits",
      config.exceptions.homeVisits,
    ).toLowerCase()}.`,
  ];

  if (config.exceptions.homeVisits === "not-supported") {
    reasons.push("NightWatch should not suggest the clinic can offer home visits without staff review.");
    return buildOutcome(scenario, {
      intentLabel: "Home visit request",
      outcomeLabel: "Manual review only",
      toneClass: "pill-warning",
      owner: "Front desk",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch explains that staff must assess home-visit eligibility and captures the callback details.",
      patientPromise: toneLine(config, "The clinic team will review whether a home visit is possible and call you back."),
      staffArtifact: "Home-visit review task with patient mobility note and callback window.",
      handoff: buildHandoff("Assess home-visit request", "Routine", config),
      reasons,
      tradeoff:
        "This avoids inappropriate promises, but it means NightWatch cannot close even simple home-visit inquiries.",
    });
  }

  if (config.exceptions.homeVisits === "manager-review") {
    reasons.push("Northside prefers manager oversight for uncommon operational requests.");
    return buildOutcome(scenario, {
      intentLabel: "Home visit request",
      outcomeLabel: "Manager review",
      toneClass: "pill-warm",
      owner: "Practice manager",
      priority: "Before lunch",
      automatic: false,
      automationAction:
        "NightWatch captures the request and routes it to the practice manager for operational review.",
      patientPromise: toneLine(config, "I will have the clinic review this request and contact you."),
      staffArtifact: "Manager task with visit reason, mobility context, and next-day timing.",
      handoff: buildHandoff("Manager review for home visit", "Before lunch", config, "Practice manager"),
      reasons,
      tradeoff:
        "This keeps rare workflows controlled, but it adds a separate approval lane for something that may still end in a simple callback.",
    });
  }

  reasons.push("Home visits stay templated as staff callbacks instead of custom branching.");
  return buildOutcome(scenario, {
    intentLabel: "Home visit request",
    outcomeLabel: "Staff callback task",
    toneClass: "pill-warm",
    owner: "Front desk",
    priority: "Routine",
    automatic: false,
    automationAction:
      "NightWatch creates a structured callback task for staff to assess the request during business hours.",
    patientPromise: toneLine(config, "The clinic will review this request and call you back."),
    staffArtifact: "Home-visit callback task in the front-desk lane.",
    handoff: buildHandoff("Home-visit callback", "Routine", config),
    reasons,
    tradeoff:
      "This is not fully automated, but it is still self-serve because the clinic selects from a reusable pattern instead of bespoke setup.",
  });
}

function simulatePaperwork(scenario, config) {
  const reasons = [
    `Paperwork and referrals are routed as ${labelFor(
      "exceptions.paperwork",
      config.exceptions.paperwork,
    ).toLowerCase()}.`,
  ];

  if (config.exceptions.paperwork === "portal-message") {
    reasons.push("NightWatch can redirect low-risk admin requests into a standard portal workflow.");
    return buildOutcome(scenario, {
      intentLabel: "Paperwork and referral",
      outcomeLabel: "Portal + log",
      toneClass: "pill-success",
      owner: "NightWatch",
      priority: "Routine",
      automatic: true,
      automationAction:
        "NightWatch points the caller to the portal workflow and logs the request for reference.",
      patientPromise: toneLine(config, "I have sent the portal steps and recorded your request for the team."),
      staffArtifact: "Log entry only unless the patient cannot complete the portal step.",
      reasons,
      tradeoff:
        "This is efficient at scale, but it assumes the clinic is comfortable moving some admin work away from phone callbacks.",
    });
  }

  if (config.exceptions.paperwork === "callback-request") {
    reasons.push("Northside wants staff to decide the right paperwork path before making commitments.");
    return buildOutcome(scenario, {
      intentLabel: "Paperwork and referral",
      outcomeLabel: "Callback request",
      toneClass: "pill-warm",
      owner: "Admin",
      priority: "Routine",
      automatic: false,
      automationAction:
        "NightWatch captures the deadline and sends a callback request to admin staff.",
      patientPromise: toneLine(config, "The admin team will call you back about the referral and form."),
      staffArtifact: "Admin callback task with document type, deadline, and requested channel.",
      handoff: buildHandoff("Paperwork and referral callback", "Routine", config, "Admin"),
      reasons,
      tradeoff:
        "This keeps admin in control, but it preserves one more phone loop for a common request class.",
    });
  }

  reasons.push("NightWatch should turn repeated admin requests into structured tasks by default.");
  return buildOutcome(scenario, {
    intentLabel: "Paperwork and referral",
    outcomeLabel: "Admin task",
    toneClass: "pill-warm",
    owner: "Admin",
    priority: "Routine",
    automatic: false,
    automationAction:
      "NightWatch creates an admin follow-up task instead of leaving a loose voicemail for staff to decode.",
    patientPromise: toneLine(config, "I have sent this to the admin team with your requested deadline."),
    staffArtifact: "Admin task with referral type, deadline, and callback preference.",
    handoff: buildHandoff("Process referral and paperwork request", "Routine", config, "Admin"),
    reasons,
    tradeoff:
      "This is not a zero-human path, but it still removes the manual onboarding work of inventing one-off handling rules.",
  });
}

function buildEmergencyOutcome(scenario, config) {
  return buildOutcome(scenario, {
    intentLabel: "Emergency symptom",
    outcomeLabel: "Emergency redirect",
    toneClass: "pill-danger",
    owner: "On-call pathway",
    priority: "Immediate",
    automatic: true,
    automationAction:
      "NightWatch immediately gives emergency guidance, documents the symptom, and alerts the clinic based on the configured escalation timing.",
    patientPromise:
      "This needs urgent medical attention now. Please call emergency services or go to the nearest emergency department.",
    staffArtifact: `Emergency event log plus ${labelFor(
      "safety.urgentEscalation",
      config.safety.urgentEscalation,
    ).toLowerCase()}.`,
    handoff:
      config.safety.urgentEscalation === "immediate-alert"
        ? buildHandoff("Emergency event alert", "Immediate", config, "On-call pathway")
        : buildHandoff("Emergency event log for opening", "Before opening", config, "On-call pathway"),
    reasons: [
      "Emergency behavior is a locked NightWatch safety default.",
      `Northside has chosen ${labelFor(
        "safety.urgentEscalation",
        config.safety.urgentEscalation,
      ).toLowerCase()} for urgent alerts.`,
    ],
    tradeoff:
      "This removes clinic configurability by design, because emergency response should not depend on bespoke onboarding choices.",
  });
}

function buildFrontDeskOutcome(scenario, automationAction, owner, priority) {
  return buildOutcome(scenario, {
    intentLabel: inferIntentLabel(scenario.intent),
    outcomeLabel: "Out of scope",
    toneClass: "pill-warning",
    owner,
    priority,
    automatic: false,
    automationAction,
    patientPromise: "This request needs the clinic team directly.",
    staffArtifact: "No new NightWatch behavior is applied for this path.",
    reasons: ["Current scope boundaries leave this call type with clinic staff."],
    tradeoff:
      "Clear boundaries avoid false automation, but they also reduce the amount of work NightWatch can absorb.",
  });
}

function buildOutcome(scenario, details) {
  return {
    ...scenario,
    ...details,
  };
}

function buildHandoff(title, sla, config, ownerOverride) {
  return {
    title,
    sla,
    channel: labelFor("hours.handoffChannel", config.hours.handoffChannel),
    ownerOverride: ownerOverride || null,
    summary:
      config.handoff.detailLevel === "clinical-summary"
        ? "NightWatch includes symptom framing, callback target, and explicit next-best action."
        : config.handoff.detailLevel === "full-checklist"
          ? "NightWatch includes a fuller checklist so staff do not need the raw transcript first."
          : "NightWatch includes a short structured brief ready for the shared task board.",
  };
}

function buildCoverageSummary(config, outcomes) {
  const automatedOutcomes = outcomes.filter((item) => item.automatic && !item.handoff);
  const handoffOutcomes = outcomes.filter((item) => item.handoff);
  return {
    owned: [
      `${labelFor("hours.businessCoverage", config.hours.businessCoverage)} during business hours`,
      `${labelFor("hours.afterHoursMode", config.hours.afterHoursMode)} after hours`,
      `${labelFor("booking.cancellations", config.booking.cancellations)}`,
      `${labelFor("booking.newPatients", config.booking.newPatients)}`,
      `${automatedOutcomes.length} of ${SCENARIOS.length} sample calls fully resolved without staff`,
    ],
    handoff: [
      `${labelFor("booking.sameDayUrgent", config.booking.sameDayUrgent)} for symptomatic same-day requests`,
      `${labelFor("exceptions.repeatScriptsAfterHours", config.exceptions.repeatScriptsAfterHours)} for overnight scripts`,
      `${handoffOutcomes.length} named staff tasks generated from the simulated calls`,
    ],
    never: LOCKED_DEFAULTS.map((item) => item.title),
  };
}

function describeCustomizations() {
  const openDoctors = getCliniciansByStatus(state.config, "open").join(", ");
  const approvalDoctors = getCliniciansByStatus(state.config, "approval").join(", ");

  return [
    `Business-hours coverage is set to ${labelFor(
      "hours.businessCoverage",
      state.config.hours.businessCoverage,
    ).toLowerCase()}.`,
    `After-hours routine calls become ${labelFor(
      "hours.routineAfterHours",
      state.config.hours.routineAfterHours,
    ).toLowerCase()}.`,
    `New patients can be routed directly to ${openDoctors || "no open clinicians"}.`,
    `Approval is still required for ${approvalDoctors || "no clinicians currently requiring approval"}.`,
    `Results requests follow ${labelFor(
      "safety.resultsRelease",
      state.config.safety.resultsRelease,
    ).toLowerCase()}.`,
    `Staff receive a ${labelFor(
      "handoff.detailLevel",
      state.config.handoff.detailLevel,
    ).toLowerCase()} in the ${labelFor(
      "hours.handoffChannel",
      state.config.hours.handoffChannel,
    ).toLowerCase()}.`,
  ];
}

function renderClinicianCard(clinician) {
  return `
    <article class="clinician-card">
      <div class="step-header">
        <div>
          <p class="section-label">Clinician</p>
          <h4>${clinician.name}</h4>
          <p>${clinician.focus}</p>
        </div>
        <div class="chip-row">
          ${renderPill(labelFor("clinician.newPatients", clinician.newPatients), badgeToneForClinician(clinician.newPatients))}
        </div>
      </div>
      <div class="clinician-controls">
        ${renderClinicianSelect(
          clinician.id,
          "newPatients",
          "New-patient status",
          clinician.newPatients,
          OPTION_LABELS["clinician.newPatients"],
        )}
        ${renderClinicianSelect(
          clinician.id,
          "bookingScope",
          "Booking scope",
          clinician.bookingScope,
          OPTION_LABELS["clinician.bookingScope"],
        )}
      </div>
    </article>
  `;
}

function renderSelect(label, path, value, options, helper) {
  return `
    <label class="field">
      <span>${label}</span>
      <select data-path="${path}">
        ${renderOptions(options, value)}
      </select>
      <small class="helper">${helper}</small>
    </label>
  `;
}

function renderClinicianSelect(clinicianId, field, label, value, options) {
  return `
    <label class="field">
      <span>${label}</span>
      <select data-clinician-id="${clinicianId}" data-field="${field}">
        ${renderOptions(options, value)}
      </select>
    </label>
  `;
}

function renderOptions(options, selectedValue) {
  return Object.entries(options)
    .map(
      ([value, label]) =>
        `<option value="${value}" ${value === selectedValue ? "selected" : ""}>${label}</option>`,
    )
    .join("");
}

function renderPill(label, toneClass) {
  return `<span class="pill ${toneClass}">${label}</span>`;
}

function getFilteredOutcomes(outcomes) {
  if (state.scenarioFilter === "all") {
    return outcomes;
  }

  if (state.scenarioFilter === "handoff") {
    return outcomes.filter((item) => item.handoff);
  }

  return outcomes.filter((item) => item.time === state.scenarioFilter);
}

function ensureSelectedScenario(filteredOutcomes) {
  if (filteredOutcomes.length === 0) {
    state.selectedScenarioId = null;
    return;
  }

  const stillVisible = filteredOutcomes.some((item) => item.id === state.selectedScenarioId);
  if (!stillVisible) {
    state.selectedScenarioId = filteredOutcomes[0].id;
  }
}

function getClinician(config, clinicianId) {
  return config.clinicians.find((item) => item.id === clinicianId);
}

function getCliniciansByStatus(config, status) {
  return config.clinicians
    .filter((item) => item.newPatients === status && item.bookingScope === "all-visits")
    .map((item) => item.name);
}

function countClinicians(config, status) {
  return config.clinicians.filter((item) => item.newPatients === status).length;
}

function groupClinicians(clinicians) {
  return {
    open: clinicians.filter((item) => item.newPatients === "open").map((item) => item.name).join(", "),
    approval: clinicians
      .filter((item) => item.newPatients === "approval")
      .map((item) => item.name)
      .join(", "),
    closed: clinicians.filter((item) => item.newPatients === "closed").map((item) => item.name).join(", "),
  };
}

function getRequiredFields(detailLevel) {
  if (detailLevel === "full-checklist") {
    return [
      "Caller and patient name",
      "Callback number and preferred time",
      "Requested clinician or outcome",
      "New or existing patient status",
      "Relevant safety note or escalation reason",
      "Why NightWatch could not complete the request alone",
    ];
  }

  if (detailLevel === "clinical-summary") {
    return [
      "Caller and patient name",
      "Symptom or request summary",
      "Callback target and urgency",
      "Escalation reasoning",
      "Recommended next-best action",
    ];
  }

  return [
    "Caller and patient name",
    "Callback number",
    "Reason for the task",
    "Requested clinician or action",
  ];
}

function labelFor(path, value) {
  return OPTION_LABELS[path]?.[value] || value;
}

function toneLine(config, text) {
  if (config.safety.tone === "warm" || config.handoff.followUpTone === "warm") {
    return text;
  }

  if (config.safety.tone === "direct" || config.handoff.followUpTone === "direct") {
    return text.replace("I will", "I can").replace("the clinic team", "the clinic");
  }

  return text;
}

function badgeToneForClinician(status) {
  if (status === "open") {
    return "pill-success";
  }

  if (status === "approval") {
    return "pill-warm";
  }

  return "pill-warning";
}

function formatScenarioTime(value) {
  return value === "business" ? "Business hours" : "After hours";
}

function inferIntentLabel(intent) {
  const labels = {
    "new-patient-specific": "New patient request",
    "new-patient-open": "New patient request",
    "same-day-urgent": "Same-day urgent request",
    cancellation: "Cancellation",
    "repeat-script": "Repeat script",
    emergency: "Emergency symptom",
    "moderate-clinical": "Moderate clinical issue",
    "results-normal": "Results request",
    "home-visit": "Home visit request",
    paperwork: "Paperwork and referral",
  };
  return labels[intent] || "Call request";
}

function flattenConfig(config) {
  const flat = {};
  const groups = ["hours", "booking", "safety", "exceptions", "handoff"];
  groups.forEach((group) => {
    Object.entries(config[group]).forEach(([key, value]) => {
      flat[`${group}.${key}`] = value;
    });
  });
  config.clinicians.forEach((clinician) => {
    flat[`clinicians.${clinician.id}.newPatients`] = clinician.newPatients;
    flat[`clinicians.${clinician.id}.bookingScope`] = clinician.bookingScope;
  });
  return flat;
}

function getModifiedFieldCount() {
  const baseline = flattenConfig(buildTemplateConfig(state.activeTemplate));
  const current = flattenConfig(state.config);
  return Object.keys(current).filter((key) => current[key] !== baseline[key]).length;
}

function setByPath(target, path, value) {
  const keys = path.split(".");
  let pointer = target;
  while (keys.length > 1) {
    pointer = pointer[keys.shift()];
  }
  pointer[keys[0]] = value;
}

function createVoicemailInbox() {
  const VOICEMAIL_TIMEZONE = "Australia/Sydney";
  const MORNING_BATCH_AT = new Date("2026-05-04T07:32:00+10:00");
  const PROCESSING_STEPS = [
    {
      title: "Overnight inbox",
      helper: "Voicemails land with transcript and caller metadata.",
    },
    {
      title: "Intent extraction",
      helper: "NightWatch classifies why the patient called.",
    },
    {
      title: "Urgency scoring",
      helper: "Clinical cues and caller wording shape callback timing.",
    },
    {
      title: "Policy routing",
      helper: "The current Northside configuration picks the safest next path.",
    },
    {
      title: "Morning handoff",
      helper: "Each message becomes a trackable, structured work item.",
    },
  ];

  const ACTION_OPTIONS = [
    "Callback patient",
    "Route to nurse triage",
    "Route to duty clinician",
    "Prepare repeat script",
    "Book or move appointment",
    "Send secure message",
    "Send to billing",
    "Escalate to practice manager",
    "Request more information",
    "Close after callback",
  ];

  const RAW_VOICEMAILS = [
    {
      id: "vm-001",
      source: "After-hours line",
      receivedAt: "2026-05-03T19:12:00+10:00",
      durationSec: 91,
      callerNumber: "0401556210",
      transcriptConfidence: 0.94,
      transcript:
        "Hi this is Helen Brooks, date of birth 14 March 1978. I'm out of my blood pressure tablets and I only have one left. Could someone call me tomorrow morning about a repeat script? You can reach me on 0401 556 210.",
    },
    {
      id: "vm-002",
      source: "After-hours line",
      receivedAt: "2026-05-03T20:43:00+10:00",
      durationSec: 73,
      callerNumber: "0410228994",
      transcriptConfidence: 0.91,
      transcript:
        "This is Tom Wilson calling about my daughter Sophie Wilson, she's six. She's had a fever for two days and tonight she's tugging at her ear and crying. If a nurse could call first thing in the morning that would be great, 0410 228 994.",
    },
    {
      id: "vm-003",
      source: "Results line",
      receivedAt: "2026-05-03T21:15:00+10:00",
      durationSec: 49,
      callerNumber: "0433098771",
      transcriptConfidence: 0.97,
      transcript:
        "Um hi my name's Darren Lee. I missed a call saying my blood test results were normal. If someone can ring me back tomorrow after 3, that'd be great. DOB 22 11 1989. Number 0433 098 771.",
    },
    {
      id: "vm-004",
      source: "Overflow line",
      receivedAt: "2026-05-03T23:02:00+10:00",
      durationSec: 38,
      callerNumber: "0402665913",
      transcriptConfidence: 0.99,
      transcript:
        "Hello this is Maria Gomez, I need to cancel my 10am appointment with Dr Singh tomorrow because my son is sick. Please text me other times next week. 0402 665 913.",
    },
    {
      id: "vm-005",
      source: "After-hours line",
      receivedAt: "2026-05-04T05:52:00+10:00",
      durationSec: 58,
      callerNumber: "0407112640",
      transcriptConfidence: 0.92,
      transcript:
        "Hi this is Peter Nolan, 17 July 1954. I've had tightness in my chest since about midnight and I wasn't sure if I should leave a message or go in somewhere. Please ring me as soon as you open. 0407 112 640.",
    },
    {
      id: "vm-006",
      source: "After-hours line",
      receivedAt: "2026-05-04T06:05:00+10:00",
      durationSec: 64,
      callerNumber: "0455802144",
      transcriptConfidence: 0.88,
      transcript:
        "Hi, it's Jasmine Patel. I had a telehealth yesterday and Dr Chen said to call if the rash spread. It's on both arms this morning and my lips feel tingly. My number is 0455 802 144.",
    },
    {
      id: "vm-007",
      source: "After-hours line",
      receivedAt: "2026-05-04T06:18:00+10:00",
      durationSec: 71,
      callerNumber: "0403884221",
      transcriptConfidence: 0.67,
      transcript:
        "Uh hey, this is Michael? I need another script for, I think it's the white inhaler, Ventolin maybe, before I fly this afternoon. Birth date is 3 May 1996. Call me on the number ending 221, sorry I'm driving through a tunnel.",
    },
    {
      id: "vm-008",
      source: "Admin line",
      receivedAt: "2026-05-04T06:27:00+10:00",
      durationSec: 44,
      callerNumber: "0439724615",
      transcriptConfidence: 0.96,
      transcript:
        "Good morning, Priya Nair here, date of birth 09 02 1972. I'm checking if my referral to the cardiologist was sent. Could admin call me after 10? 0439 724 615.",
    },
    {
      id: "vm-009",
      source: "After-hours line",
      receivedAt: "2026-05-04T06:46:00+10:00",
      durationSec: 55,
      callerNumber: "0400817443",
      transcriptConfidence: 0.9,
      transcript:
        "Hi, this is Kelly James calling for my dad Robert James. His leg wound dressing is leaking again and the nurse said to let the clinic know if that happened. Please call me back on 0400 817 443.",
    },
    {
      id: "vm-010",
      source: "Admin line",
      receivedAt: "2026-05-04T06:58:00+10:00",
      durationSec: 36,
      callerNumber: "0412888131",
      transcriptConfidence: 0.99,
      transcript:
        "This is Ben Murray. I got a text saying my account is overdue but I already paid last week. Can billing call me? 0412 888 131.",
    },
    {
      id: "vm-011",
      source: "After-hours line",
      receivedAt: "2026-05-04T07:03:00+10:00",
      durationSec: 47,
      callerNumber: "0451600932",
      transcriptConfidence: 0.93,
      transcript:
        "Hi my name is Amina Saleh. I'm about eight weeks pregnant and I've started spotting a little this morning. Not sure if I should be worried. Please call me back on 0451 600 932.",
    },
    {
      id: "vm-012",
      source: "Overflow line",
      receivedAt: "2026-05-04T07:11:00+10:00",
      durationSec: 31,
      callerNumber: "0409555019",
      transcriptConfidence: 0.84,
      transcript:
        "Hi this is Greg. I think I need an appointment for my knee, it's been sore for months. Not urgent. You can ring me whenever.",
    },
    {
      id: "vm-013",
      source: "After-hours line",
      receivedAt: "2026-05-04T07:14:00+10:00",
      durationSec: 83,
      callerNumber: "0422446108",
      transcriptConfidence: 0.61,
      transcript:
        "Hi, Anika Roberts speaking. Since starting the new tablets I've been dizzy and a bit sick in the mornings. I couldn't catch the medication name on the transcript when I listened back, sorry. Please call me after school drop-off on 0422 446 108.",
    },
    {
      id: "vm-014",
      source: "Admin line",
      receivedAt: "2026-05-04T07:19:00+10:00",
      durationSec: 42,
      callerNumber: "0431885402",
      transcriptConfidence: 0.95,
      transcript:
        "Hello, this is Naomi Clarke. Our family has just moved and I need the kids' immunisation records sent to our new school. If admin can let me know what they need from me, that would help. 0431 885 402.",
    },
    {
      id: "vm-015",
      source: "After-hours line",
      receivedAt: "2026-05-04T07:23:00+10:00",
      durationSec: 52,
      callerNumber: "0432881194",
      transcriptConfidence: 0.9,
      transcript:
        "Hi this is Elaine Foster calling for my mum June Foster. She can barely get out of bed at the moment and I wanted to ask if Northside ever does home visits tomorrow afternoon. Please call me after 9 on 0432 881 194.",
    },
    {
      id: "vm-016",
      source: "Admin line",
      receivedAt: "2026-05-04T07:26:00+10:00",
      durationSec: 57,
      callerNumber: "0411993376",
      transcriptConfidence: 0.94,
      transcript:
        "Hi, Arjun Mehta here. I need a specialist referral letter and a work medical certificate sorted before Friday if possible. Could someone let me know what you need from me? 0411 993 376.",
    },
  ];

  const INTENT_RULES = [
    {
      id: "billing",
      label: "Billing question",
      baseScore: 8,
      keywords: ["account", "billing", "paid last week", "overdue"],
    },
    {
      id: "scheduling",
      label: "Appointment request",
      baseScore: 10,
      keywords: ["cancel", "appointment", "reschedule", "book", "times next week"],
    },
    {
      id: "results",
      label: "Results follow-up",
      baseScore: 18,
      keywords: ["results", "blood test", "missed a call"],
    },
    {
      id: "home-visit",
      label: "Home visit request",
      baseScore: 20,
      keywords: ["home visit", "come out", "visit tomorrow afternoon"],
    },
    {
      id: "paperwork",
      label: "Paperwork or referral",
      baseScore: 14,
      keywords: ["referral", "records", "school", "immunisation", "certificate", "letter", "form"],
    },
    {
      id: "medication",
      label: "Medication request",
      baseScore: 24,
      keywords: ["script", "tablets", "inhaler", "ventolin", "repeat"],
    },
    {
      id: "pregnancy",
      label: "Pregnancy concern",
      baseScore: 55,
      keywords: ["pregnant", "spotting"],
    },
    {
      id: "clinical",
      label: "Clinical concern",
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
    {
      pattern: /(?:chest (?:pain|tightness)|tightness in my chest)/i,
      score: 95,
      reason: "Potential emergency symptom mentioned.",
    },
    {
      pattern: /lips feel tingly/i,
      score: 44,
      reason: "Possible allergic reaction symptom mentioned.",
    },
    {
      pattern: /spotting/i,
      score: 40,
      reason: "Pregnancy-related bleeding concern.",
    },
    {
      pattern: /wound dressing.*leaking/i,
      score: 34,
      reason: "Wound care escalation requested.",
    },
    {
      pattern: /can barely get out of bed/i,
      score: 20,
      reason: "Reduced mobility may need staff assessment before promising a visit.",
    },
    {
      pattern: /fever/i,
      score: 28,
      reason: "Fever mentioned.",
    },
    {
      pattern: /crying/i,
      score: 8,
      reason: "Caller described escalating discomfort.",
    },
    {
      pattern: /only have one left/i,
      score: 18,
      reason: "Medication supply is nearly exhausted.",
    },
    {
      pattern: /fly this afternoon/i,
      score: 12,
      reason: "Time-sensitive travel constraint mentioned.",
    },
    {
      pattern: /first thing/i,
      score: 7,
      reason: "Requested early callback.",
    },
    {
      pattern: /as soon as you open/i,
      score: 12,
      reason: "Requested opening-time callback.",
    },
    {
      pattern: /not urgent/i,
      score: -22,
      reason: "Caller explicitly marked this low urgency.",
    },
  ];

  const MEDICATION_HINTS = [
    "blood pressure tablets",
    "ventolin",
    "inhaler",
    "new tablets",
  ];

  const CONTROLLED_MEDICATION_HINTS = [
    "oxycodone",
    "endone",
    "diazepam",
    "temazepam",
    "valium",
    "morphine",
    "tapentadol",
    "codeine",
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

  const inboxState = {
    items: [],
    selectedId: null,
    filters: {
      search: "",
      focus: "all",
      source: "all",
      status: "all",
      sortBy: "priority",
    },
    lastProcessedAt: MORNING_BATCH_AT,
    compiledSignature: "",
    compiledTemplateLabel: "",
    ready: false,
  };

  let inboxEls = null;

  return {
    init,
    syncPolicyContext,
  };

  function init() {
    inboxEls = {
      metrics: document.querySelector("#voicemailMetrics"),
      workflowStrip: document.querySelector("#voicemailWorkflowStrip"),
      voicemailList: document.querySelector("#voicemailList"),
      detailView: document.querySelector("#voicemailDetailView"),
      queueSummary: document.querySelector("#voicemailQueueSummary"),
      policyBadge: document.querySelector("#voicemailPolicyBadge"),
      processBatchBtn: document.querySelector("#vmProcessBatchBtn"),
      assignUrgentBtn: document.querySelector("#vmAssignUrgentBtn"),
      searchInput: document.querySelector("#vmSearchInput"),
      focusFilter: document.querySelector("#vmFocusFilter"),
      sourceFilter: document.querySelector("#vmSourceFilter"),
      statusFilter: document.querySelector("#vmStatusFilter"),
      sortBy: document.querySelector("#vmSortBy"),
      section: document.querySelector(".voicemail-section"),
    };

    if (!inboxEls.metrics || !inboxEls.voicemailList || !inboxEls.detailView) {
      return;
    }

    setupSourceFilter();
    processBatch();
    bindEvents();
    inboxState.ready = true;
    syncPolicyContext();
  }

  function bindEvents() {
    inboxEls.processBatchBtn.addEventListener("click", rerunBatch);
    inboxEls.assignUrgentBtn.addEventListener("click", assignUrgentQueue);

    inboxEls.searchInput.addEventListener("input", (event) => {
      inboxState.filters.search = event.target.value.trim().toLowerCase();
      render();
    });

    inboxEls.focusFilter.addEventListener("change", (event) => {
      inboxState.filters.focus = event.target.value;
      render();
    });

    inboxEls.sourceFilter.addEventListener("change", (event) => {
      inboxState.filters.source = event.target.value;
      render();
    });

    inboxEls.statusFilter.addEventListener("change", (event) => {
      inboxState.filters.status = event.target.value;
      render();
    });

    inboxEls.sortBy.addEventListener("change", (event) => {
      inboxState.filters.sortBy = event.target.value;
      render();
    });

    inboxEls.voicemailList.addEventListener("click", (event) => {
      const actionBtn = event.target.closest("[data-quick-action]");
      if (actionBtn) {
        event.stopPropagation();
        applyQuickAction(actionBtn.dataset.quickAction);
        return;
      }

      const card = event.target.closest("[data-card-id]");
      if (card) {
        inboxState.selectedId = card.dataset.cardId;
        render();
      }
    });

    inboxEls.detailView.addEventListener("click", (event) => {
      const action = event.target.closest("[data-detail-action]");
      if (!action || !inboxState.selectedId) {
        return;
      }

      const selected = getItem(inboxState.selectedId);
      if (!selected) {
        return;
      }

      if (action.dataset.detailAction === "save") {
        const status = inboxEls.detailView.querySelector("#vmDetailStatus").value;
        const owner = inboxEls.detailView.querySelector("#vmDetailOwner").value;
        const nextAction = inboxEls.detailView.querySelector("#vmDetailNextAction").value;
        const note = inboxEls.detailView.querySelector("#vmDetailNotes").value.trim();

        selected.status = status;
        selected.owner = owner;
        selected.nextActionLabel = nextAction;
        selected.notes = note;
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
        selected.status =
          selected.priority.level === "Critical" ? "Awaiting clinician" : "Triage in progress";
        selected.needsReview = true;
        appendLog(selected, "Flagged for additional human review.");
        render();
      }
    });

    inboxEls.detailView.addEventListener("input", (event) => {
      if (event.target.id !== "vmDetailNotes" || !inboxState.selectedId) {
        return;
      }

      const selected = getItem(inboxState.selectedId);
      if (selected) {
        selected.notes = event.target.value;
      }
    });
  }

  function syncPolicyContext() {
    if (!inboxEls || !inboxState.ready) {
      return;
    }

    const stale = inboxState.compiledSignature !== getCurrentSignature();
    inboxEls.policyBadge.textContent = stale
      ? "Draft changes pending re-run"
      : `${inboxState.compiledTemplateLabel} live`;
    inboxEls.policyBadge.classList.toggle("active", !stale);
  }

  function rerunBatch() {
    inboxEls.processBatchBtn.disabled = true;
    inboxEls.processBatchBtn.textContent = "Reprocessing...";
    inboxEls.section.classList.remove("pulse");
    window.setTimeout(() => {
      processBatch();
      inboxEls.section.classList.add("pulse");
      inboxEls.processBatchBtn.disabled = false;
      inboxEls.processBatchBtn.textContent = "Re-run overnight triage";
    }, 550);
  }

  function processBatch() {
    const config = state.config;
    const previousSelection = inboxState.selectedId;
    inboxState.lastProcessedAt = new Date(
      MORNING_BATCH_AT.getTime() + Math.floor(Math.random() * 4) * 60000,
    );
    inboxState.items = RAW_VOICEMAILS.map((raw) => buildWorkItem(raw, config));
    inboxState.selectedId =
      previousSelection && inboxState.items.some((item) => item.id === previousSelection)
        ? previousSelection
        : inboxState.items[0]?.id ?? null;
    inboxState.compiledSignature = getCurrentSignature();
    inboxState.compiledTemplateLabel = TEMPLATES[state.activeTemplate].name;
    render();
  }

  function buildWorkItem(raw, config) {
    const extracted = extractFacts(raw);
    const intent = detectIntent(raw.transcript);
    const urgency = scoreUrgency(raw, intent, extracted);
    const missingDetails = findMissingDetails(raw, extracted, intent, urgency);
    const nextStep = recommendNextStep(raw, intent, urgency, extracted, missingDetails, config);
    const confidence = scoreConfidence(raw, extracted, missingDetails, urgency, intent, nextStep);
    const needsReview =
      nextStep.requiresReview ||
      confidence < 0.72 ||
      urgency.level === "Critical" ||
      missingDetails.some((item) => item.severity === "high");
    const dueAt = computeDueAt(urgency.level);
    const owner = urgency.level === "Critical" ? "Duty clinician" : nextStep.owner;
    const summary = buildSummary(extracted, intent, urgency, nextStep);
    const automated = nextStep.automated;
    const status =
      nextStep.status ||
      (owner === "Duty clinician"
        ? "Awaiting clinician"
        : automated
          ? "Resolved"
          : "New");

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
      status,
      notes: "",
      automated,
      workflowOutcome: nextStep.outcomeLabel,
      policyLabel: nextStep.policyLabel,
      patientPromise: nextStep.patientPromise,
      detailLevelLabel: labelFor("handoff.detailLevel", config.handoff.detailLevel),
      handoffChannelLabel: labelFor("hours.handoffChannel", config.hours.handoffChannel),
      estimatedSecondsSaved: estimateSecondsSaved(raw.durationSec, confidence, automated),
      activityLog: [
        {
          at: inboxState.lastProcessedAt.toISOString(),
          body: `Compiled under ${TEMPLATES[state.activeTemplate].name} and routed to ${owner}.`,
        },
        {
          at: inboxState.lastProcessedAt.toISOString(),
          body: `Applied ${nextStep.policyLabel.toLowerCase()} with a ${labelFor(
            "handoff.detailLevel",
            config.handoff.detailLevel,
          ).toLowerCase()}.`,
        },
      ],
    };
  }

  function extractFacts(raw) {
    const transcript = raw.transcript;
    const callerName = matchName(
      [
        /\bthis is ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
        /\bmy name'?s ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
        /\bmy name is ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
        /\bit's ([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
        /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}) here\b/i,
        /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2}) speaking\b/i,
      ],
      transcript,
    );

    const relationMatch = transcript.match(
      /\b(?:about|for) my (daughter|son|dad|mum|mom|father|mother)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+){0,2})/i,
    );
    const patientName = relationMatch ? titleCase(relationMatch[2]) : callerName;
    const relationship = relationMatch ? titleCase(relationMatch[1]) : null;
    const dobMatch = transcript.match(
      /\b(?:date of birth|birth date|dob)\s*(?:is|:)?\s*([0-9]{1,2}(?:\s|\/|-)[0-9]{1,2}(?:\s|\/|-)[0-9]{2,4}|[0-9]{1,2}\s+[A-Za-z]+\s+[0-9]{4})/i,
    );
    const fallbackDobMatch = transcript.match(/\b([0-9]{1,2}\s+[A-Za-z]+\s+[0-9]{4})\b/);
    const appointmentMatch = transcript.match(
      /\b(\d{1,2}(?::\d{2})?\s?(?:am|pm)) appointment\b/i,
    );
    const preferredWindow = extractPreferredWindow(transcript);
    const explicitNumber = normalizePhone(findTranscriptPhone(transcript));
    const fallbackPhone = normalizePhone(raw.callerNumber);
    const callbackNumber = explicitNumber || fallbackPhone;
    const phoneSource = explicitNumber ? "transcript" : "caller ID";
    const medications = MEDICATION_HINTS.filter((item) =>
      new RegExp(item, "i").test(transcript),
    ).map(titleCase);
    const symptoms = SYMPTOM_HINTS.filter((item) => item.pattern.test(transcript)).map(
      (item) => item.label,
    );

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
    let bestRule = {
      id: "admin",
      label: "General admin request",
      baseScore: 10,
      keywords: [],
    };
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

    if (
      rule.id === "scheduling" &&
      (lower.includes("cancel") || lower.includes("reschedule"))
    ) {
      bonus += 12;
    }

    if (rule.id === "results" && lower.includes("normal")) {
      bonus += 10;
    }

    if (rule.id === "paperwork" && (lower.includes("referral") || lower.includes("records"))) {
      bonus += 8;
    }

    if (rule.id === "medication" && (lower.includes("script") || lower.includes("tablets"))) {
      bonus += 8;
    }

    if (rule.id === "pregnancy" && lower.includes("pregnant")) {
      bonus += 10;
    }

    if (rule.id === "clinical" && lower.includes("chest")) {
      bonus += 8;
    }

    if (rule.id === "home-visit" && lower.includes("home visit")) {
      bonus += 12;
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
      reasons.push("Third-party caller is reporting a current clinical issue.");
    }

    if (/she's six|he's six|child|daughter|son/i.test(transcript)) {
      score += 7;
      reasons.push("Child-related call elevated for quicker review.");
    }

    if (raw.transcriptConfidence < 0.72) {
      reasons.push("Transcript confidence is low, so the summary needs human confirmation.");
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

    if (
      !hasLikelyFullName(extracted.patientName) &&
      !["billing", "paperwork"].includes(intent.id)
    ) {
      gaps.push({
        severity: urgency.level === "Critical" ? "high" : "medium",
        text: "Patient identity is incomplete; confirm the full name before closing the task.",
      });
    }

    if (
      !extracted.dob &&
      ["medication", "results", "pregnancy", "clinical"].includes(intent.id)
    ) {
      gaps.push({
        severity: urgency.level === "Critical" ? "high" : "medium",
        text: "No date of birth was captured for a call that likely needs record access.",
      });
    }

    if (!extracted.callbackNumber) {
      gaps.push({
        severity: "high",
        text: "No callback number was captured clearly enough to act without checking caller ID.",
      });
    } else if (extracted.phoneSource === "caller ID" && urgency.level !== "Low") {
      gaps.push({
        severity: "medium",
        text: "Callback number fell back to caller ID rather than a clear spoken number.",
      });
    }

    if (raw.transcriptConfidence < 0.72) {
      gaps.push({
        severity: "high",
        text: "Transcript confidence is low. Review the message carefully before taking action.",
      });
    }

    if (urgency.level === "Critical") {
      gaps.push({
        severity: "high",
        text: "Clinical urgency is too high to leave solely in automation. Human escalation is required.",
      });
    }

    return gaps;
  }

  function scoreConfidence(raw, extracted, missingDetails, urgency, intent, nextStep) {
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

    if (nextStep.requiresReview) {
      score -= 0.04;
    }

    if (nextStep.automated && urgency.level === "Low") {
      score += 0.03;
    }

    if (urgency.level === "Critical") {
      score = Math.min(score, 0.74);
    }

    return clamp(score, 0.46, 0.99);
  }

  function buildSummary(extracted, intent, urgency, nextStep) {
    const name = extracted.patientName;
    const symptomSummary = extracted.symptoms[0];
    const medication = extracted.medications[0];

    if (intent.id === "pregnancy") {
      return `${name} reported spotting in early pregnancy and needs same-morning review.`;
    }

    if (intent.id === "clinical" && symptomSummary) {
      return `${name} reported ${symptomSummary.toLowerCase()} and should be reviewed ${
        urgency.level === "Critical" ? "immediately" : "this morning"
      }.`;
    }

    if (intent.id === "medication" && medication) {
      return `${name} asked for help with ${medication.toLowerCase()} and may run out today.`;
    }

    if (intent.id === "results") {
      return `${name} wants a normal-results follow-up handled without replaying the full voicemail.`;
    }

    if (intent.id === "home-visit") {
      return `${name} asked whether Northside can assess a home visit tomorrow.`;
    }

    if (intent.id === "paperwork") {
      return `${name} needs paperwork or referral follow-up with a clear next step.`;
    }

    if (intent.id === "scheduling") {
      return `${name} needs an appointment change, with SMS preferred for new options when possible.`;
    }

    if (intent.id === "billing") {
      return `${name} wants a billing discrepancy checked before the account is chased again.`;
    }

    return `${name} left a voicemail that NightWatch routed as ${nextStep.outcomeLabel.toLowerCase()}.`;
  }

  function recommendNextStep(raw, intent, urgency, extracted, missingDetails, config) {
    const transcript = raw.transcript.toLowerCase();

    if (urgency.level === "Critical") {
      return {
        owner: "Duty clinician",
        actionLabel: "Route to duty clinician",
        text:
          "Immediate callback by the duty clinician. Retry twice if unanswered and use the clinic safety wording if the patient cannot be reached.",
        patientPromise:
          "This needs urgent medical attention now. If symptoms are worsening, seek emergency care immediately.",
        automated: false,
        status: "Awaiting clinician",
        outcomeLabel: "Emergency escalation",
        policyLabel: "Locked emergency behavior",
        requiresReview: true,
      };
    }

    if (intent.id === "pregnancy") {
      if (config.safety.pregnancyConcerns === "urgent-care-if-worse") {
        return {
          owner: "Nurse triage",
          actionLabel: "Route to nurse triage",
          text:
            "Create a same-morning nurse callback and include stronger overnight advice if bleeding or pain worsens.",
          patientPromise: toneLine(
            config,
            "A nurse will review this when the clinic opens. If the bleeding or pain worsens before then, seek urgent care.",
          ),
          automated: false,
          outcomeLabel: "Nurse callback + safety advice",
          policyLabel: labelFor(
            "safety.pregnancyConcerns",
            config.safety.pregnancyConcerns,
          ),
          requiresReview: true,
        };
      }

      return {
        owner: "Nurse triage",
        actionLabel: "Route to nurse triage",
        text: "Create a same-morning nurse callback with the pregnancy concern summarized for staff.",
        patientPromise: toneLine(
          config,
          "A nurse will review this and call you back when the clinic opens.",
        ),
        automated: false,
        outcomeLabel: "Same-morning nurse callback",
        policyLabel: labelFor("safety.pregnancyConcerns", config.safety.pregnancyConcerns),
        requiresReview: true,
      };
    }

    if (intent.id === "clinical") {
      if (config.safety.moderateAfterHours === "urgent-care-advice") {
        return {
          owner: "Nurse triage",
          actionLabel: "Route to nurse triage",
          text:
            "Create a nurse callback for opening and include the stronger care-if-worse advice NightWatch already gave overnight.",
          patientPromise: toneLine(
            config,
            "If symptoms worsen tonight, please seek urgent care. The clinic will also review this at opening.",
          ),
          automated: false,
          outcomeLabel: "Urgent care advice",
          policyLabel: labelFor(
            "safety.moderateAfterHours",
            config.safety.moderateAfterHours,
          ),
          requiresReview: missingDetails.length > 0,
        };
      }

      if (config.safety.moderateAfterHours === "morning-review") {
        return {
          owner: "Nurse triage",
          actionLabel: "Route to nurse triage",
          text:
            "Queue a morning review task rather than promising a same-night or same-minute callback.",
          patientPromise: toneLine(config, "The clinic will review this first thing in the morning."),
          automated: false,
          outcomeLabel: "Morning review",
          policyLabel: labelFor(
            "safety.moderateAfterHours",
            config.safety.moderateAfterHours,
          ),
          requiresReview: false,
        };
      }

      return {
        owner: "Nurse triage",
        actionLabel: "Route to nurse triage",
        text:
          missingDetails.length > 0
            ? "Nurse reviews the summary first, then confirms identity and callback details before advice."
            : "Nurse callback this morning using the structured summary instead of the full recording.",
        patientPromise: toneLine(
          config,
          "A nurse will review this and call you back when the clinic opens.",
        ),
        automated: false,
        outcomeLabel: "Nurse callback",
        policyLabel: labelFor("safety.moderateAfterHours", config.safety.moderateAfterHours),
        requiresReview: false,
      };
    }

    if (intent.id === "medication") {
      const controlledRequest = mentionsControlledMedication(transcript);
      if (
        controlledRequest ||
        config.exceptions.controlledScripts === "staff-approval"
      ) {
        return {
          owner: "Duty clinician",
          actionLabel: "Route to duty clinician",
          text:
            "Collect the context and send an approval-ready task. NightWatch should not promise this prescription automatically.",
          patientPromise: toneLine(
            config,
            "The clinic will review this request and call you back as soon as it can.",
          ),
          automated: false,
          status: "Awaiting clinician",
          outcomeLabel: "Approval required",
          policyLabel: labelFor(
            "exceptions.controlledScripts",
            config.exceptions.controlledScripts,
          ),
          requiresReview: true,
        };
      }

      if (config.exceptions.repeatScriptsAfterHours === "nurse-review") {
        return {
          owner: "Nurse triage",
          actionLabel: "Route to nurse triage",
          text:
            "Send the overnight medication request to nurse review before promising a repeat script callback.",
          patientPromise: toneLine(
            config,
            "The clinic will review this medication request and call you back in the morning.",
          ),
          automated: false,
          outcomeLabel: "Nurse review",
          policyLabel: labelFor(
            "exceptions.repeatScriptsAfterHours",
            config.exceptions.repeatScriptsAfterHours,
          ),
          requiresReview: missingDetails.length > 0,
        };
      }

      if (config.exceptions.repeatScriptsAfterHours === "not-supported") {
        return {
          owner: "Front desk",
          actionLabel: "Callback patient",
          text:
            "Create a callback task without promising turnaround for the script before staff review.",
          patientPromise: toneLine(
            config,
            "The clinic team will review this request when the clinic opens and call you back.",
          ),
          automated: false,
          outcomeLabel: "Callback request",
          policyLabel: labelFor(
            "exceptions.repeatScriptsAfterHours",
            config.exceptions.repeatScriptsAfterHours,
          ),
          requiresReview: false,
        };
      }

      return {
        owner: "Scripts queue",
        actionLabel: "Prepare repeat script",
        text:
          "Send to the scripts queue, then let staff confirm the prescription plan without replaying the voicemail.",
        patientPromise: toneLine(
          config,
          "I have sent this to the scripts queue for the morning review.",
        ),
        automated: false,
        outcomeLabel: "Scripts queue",
        policyLabel: labelFor(
          "exceptions.repeatScriptsAfterHours",
          config.exceptions.repeatScriptsAfterHours,
        ),
        requiresReview: false,
      };
    }

    if (intent.id === "results") {
      if (
        config.safety.resultsRelease === "secure-message-normal-only" &&
        /normal/i.test(raw.transcript)
      ) {
        return {
          owner: "NightWatch",
          actionLabel: "Send secure message",
          text:
            "NightWatch can close the loop on clearly normal results and log the interaction for staff reference.",
          patientPromise: toneLine(
            config,
            "I have logged this request and the clinic can send the normal result update securely today.",
          ),
          automated: true,
          status: "Resolved",
          outcomeLabel: "Secure message",
          policyLabel: labelFor(
            "safety.resultsRelease",
            config.safety.resultsRelease,
          ),
          requiresReview: false,
        };
      }

      return {
        owner: "Front desk",
        actionLabel: "Callback patient",
        text: `Place a timed callback ${
          extracted.preferredWindow ? extracted.preferredWindow.toLowerCase() : "today"
        } and confirm whether clinician follow-up is still needed.`,
        patientPromise: toneLine(
          config,
          "The clinic will call you back with the results update.",
        ),
        automated: false,
        outcomeLabel: "Staff callback",
        policyLabel: labelFor("safety.resultsRelease", config.safety.resultsRelease),
        requiresReview: false,
      };
    }

    if (intent.id === "scheduling") {
      if (/cancel|reschedule|times next week|text me/i.test(transcript)) {
        if (config.booking.cancellations === "sms-reschedule") {
          return {
            owner: "NightWatch",
            actionLabel: "Book or move appointment",
            text:
              "NightWatch can log the cancellation, release the slot, and send replacement options by text.",
            patientPromise: toneLine(
              config,
              "I have logged the cancellation and the clinic will send new appointment options by text.",
            ),
            automated: true,
            status: "Resolved",
            outcomeLabel: "SMS rebook",
            policyLabel: labelFor("booking.cancellations", config.booking.cancellations),
            requiresReview: false,
          };
        }

        if (config.booking.cancellations === "voicemail") {
          return {
            owner: "Front desk",
            actionLabel: "Book or move appointment",
            text:
              "Keep the task in the morning voicemail lane so staff can cancel and rebook manually.",
            patientPromise: toneLine(
              config,
              "The clinic team will review this request and contact you.",
            ),
            automated: false,
            outcomeLabel: "Morning inbox task",
            policyLabel: labelFor("booking.cancellations", config.booking.cancellations),
            requiresReview: false,
          };
        }

        return {
          owner: "Front desk",
          actionLabel: "Book or move appointment",
          text:
            "Create a front-desk task so staff can cancel, reopen the slot, and send suitable new options.",
          patientPromise: toneLine(
            config,
            "The clinic team will review this change request and contact you.",
          ),
          automated: false,
          outcomeLabel: "Front-desk callback",
          policyLabel: labelFor("booking.cancellations", config.booking.cancellations),
          requiresReview: false,
        };
      }

      return {
        owner: "Front desk",
        actionLabel: "Book or move appointment",
        text:
          "Convert the voicemail into a booking task so the front desk can complete it without reopening audio.",
        patientPromise: toneLine(
          config,
          "The clinic team will review this appointment request and call you back.",
        ),
        automated: false,
        outcomeLabel: "Booking task",
        policyLabel: labelFor("hours.routineAfterHours", config.hours.routineAfterHours),
        requiresReview: false,
      };
    }

    if (intent.id === "home-visit") {
      if (config.exceptions.homeVisits === "manager-review") {
        return {
          owner: "Practice manager",
          actionLabel: "Escalate to practice manager",
          text:
            "Route rare operational requests like home visits to the practice manager for review.",
          patientPromise: toneLine(
            config,
            "The clinic will review whether a home visit is possible and contact you.",
          ),
          automated: false,
          outcomeLabel: "Manager review",
          policyLabel: labelFor("exceptions.homeVisits", config.exceptions.homeVisits),
          requiresReview: true,
        };
      }

      if (config.exceptions.homeVisits === "not-supported") {
        return {
          owner: "Front desk",
          actionLabel: "Callback patient",
          text:
            "Explain that staff must assess home-visit eligibility manually before any promise is made.",
          patientPromise: toneLine(
            config,
            "The clinic team will review whether this request can be supported and call you back.",
          ),
          automated: false,
          outcomeLabel: "Manual review only",
          policyLabel: labelFor("exceptions.homeVisits", config.exceptions.homeVisits),
          requiresReview: true,
        };
      }

      return {
        owner: "Front desk",
        actionLabel: "Callback patient",
        text:
          "Create a structured callback task for staff to assess the home-visit request during business hours.",
        patientPromise: toneLine(
          config,
          "The clinic will review this request and call you back.",
        ),
        automated: false,
        outcomeLabel: "Staff callback task",
        policyLabel: labelFor("exceptions.homeVisits", config.exceptions.homeVisits),
        requiresReview: false,
      };
    }

    if (intent.id === "paperwork") {
      if (config.exceptions.paperwork === "portal-message") {
        return {
          owner: "NightWatch",
          actionLabel: "Request more information",
          text:
            "NightWatch can guide the caller to the portal workflow and log the request instead of creating a phone callback.",
          patientPromise: toneLine(
            config,
            "I have recorded this and the clinic can direct you to the portal steps for the documents.",
          ),
          automated: true,
          status: "Resolved",
          outcomeLabel: "Portal guidance",
          policyLabel: labelFor("exceptions.paperwork", config.exceptions.paperwork),
          requiresReview: false,
        };
      }

      if (config.exceptions.paperwork === "callback-request") {
        return {
          owner: "Admin",
          actionLabel: "Callback patient",
          text:
            "Create an admin callback request so staff can confirm the exact document and deadline.",
          patientPromise: toneLine(
            config,
            "The admin team will call you back about this paperwork request.",
          ),
          automated: false,
          outcomeLabel: "Callback request",
          policyLabel: labelFor("exceptions.paperwork", config.exceptions.paperwork),
          requiresReview: false,
        };
      }

      return {
        owner: "Admin",
        actionLabel: "Request more information",
        text:
          "Create an admin task with the document type, deadline, and callback preference already summarized.",
        patientPromise: toneLine(
          config,
          "I have sent this to the admin team with your requested deadline.",
        ),
        automated: false,
        outcomeLabel: "Admin task",
        policyLabel: labelFor("exceptions.paperwork", config.exceptions.paperwork),
        requiresReview: false,
      };
    }

    if (intent.id === "billing") {
      return {
        owner: "Billing",
        actionLabel: "Send to billing",
        text:
          "Verify the payment status before contacting the patient again, then send a short update.",
        patientPromise: toneLine(
          config,
          "The billing team will review this and contact you if needed.",
        ),
        automated: false,
        outcomeLabel: "Billing review",
        policyLabel: "Billing route",
        requiresReview: false,
      };
    }

    return {
      owner: "Admin",
      actionLabel: "Request more information",
      text:
        "Create a structured admin task so staff can confirm the remaining details without opening the recording first.",
      patientPromise: toneLine(config, "The clinic team will review this and call you back."),
      automated: false,
      outcomeLabel: "Admin follow-up",
      policyLabel: labelFor("hours.routineAfterHours", config.hours.routineAfterHours),
      requiresReview: false,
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

  function estimateSecondsSaved(durationSec, confidence, automated) {
    if (automated) {
      return Math.round(durationSec * 0.92);
    }

    const reduction = confidence < 0.72 ? 0.4 : confidence < 0.84 ? 0.58 : 0.76;
    return Math.round(durationSec * reduction);
  }

  function assignUrgentQueue() {
    const urgentItems = inboxState.items.filter((item) =>
      ["Critical", "High"].includes(item.priority.level),
    );

    urgentItems.forEach((item) => {
      if (item.priority.level === "Critical") {
        item.owner = "Duty clinician";
        item.status = "Awaiting clinician";
      } else if (["clinical", "pregnancy"].includes(item.intent.id)) {
        item.owner = "Nurse triage";
        item.status = "Triage in progress";
      } else if (item.intent.id === "medication") {
        item.owner = "Scripts queue";
        item.status = "Triage in progress";
      } else {
        item.status = "Triage in progress";
      }

      appendLog(item, `Urgent callback assignment sent to ${item.owner}.`);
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
    } else if (item.status === "Resolved") {
      appendLog(item, "Reviewed automated closure details.");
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

    inboxState.selectedId = item.id;
    render();
  }

  function appendLog(item, body) {
    item.activityLog.unshift({
      at: new Date().toISOString(),
      body,
    });
  }

  function render() {
    if (!inboxEls) {
      return;
    }

    const filteredItems = getFilteredItems();
    ensureSelectedVisible(filteredItems);
    renderMetrics();
    renderWorkflow();
    renderQueue(filteredItems);
    renderDetail();
    syncPolicyContext();
  }

  function renderMetrics() {
    const items = inboxState.items;
    const urgentCount = items.filter((item) => ["Critical", "High"].includes(item.priority.level))
      .length;
    const reviewCount = items.filter((item) => item.needsReview).length;
    const automatedCount = items.filter((item) => item.automated).length;
    const savedMinutes = Math.round(
      items.reduce((total, item) => total + item.estimatedSecondsSaved, 0) / 60,
    );
    const cards = [
      {
        label: "Overnight voicemails",
        value: items.length,
        meta: `${items.filter((item) => item.status !== "Resolved").length} still active this morning`,
      },
      {
        label: "Urgent callbacks",
        value: urgentCount,
        meta: "Messages that should be handled before routine front-desk work",
      },
      {
        label: "Needs review",
        value: reviewCount,
        meta: "Missing details or low-confidence transcripts surfaced explicitly",
      },
      {
        label: "Listening avoided",
        value: `${savedMinutes} min`,
        meta: `${automatedCount} items already closed or reduced by current NightWatch policy`,
      },
    ];

    inboxEls.metrics.innerHTML = cards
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
    const items = inboxState.items;
    const urgentCount = items.filter((item) => ["Critical", "High"].includes(item.priority.level))
      .length;
    const automatedCount = items.filter((item) => item.automated).length;
    const markup = PROCESSING_STEPS.map((step, index) => {
      const value =
        index === 0
          ? `${items.length} received`
          : index === 1
            ? `${items.length} classified`
            : index === 2
              ? `${urgentCount} urgent`
              : index === 3
                ? `${automatedCount} auto-shaped`
                : `${items.length} tasks ready`;

      return `
        <article class="workflow-step">
          <small>Step ${index + 1}</small>
          <strong>${step.title}</strong>
          <p>${value}</p>
          <small>${step.helper}</small>
        </article>
      `;
    }).join("");

    inboxEls.workflowStrip.innerHTML = markup;
  }

  function renderQueue(items) {
    const stale = inboxState.compiledSignature !== getCurrentSignature();
    const summary = `${items.length} ${pluralize(items.length, "item", "items")} shown • last triage run ${formatTime(
      inboxState.lastProcessedAt,
    )} • ${stale ? "draft changes pending" : "queue matches current policy"}`;
    inboxEls.queueSummary.textContent = summary;

    if (items.length === 0) {
      inboxEls.voicemailList.innerHTML = `
        <div class="vm-empty-state">
          <h3>No items match this view</h3>
          <p>Try widening the filter or clearing the search to bring work back in.</p>
        </div>
      `;
      return;
    }

    inboxEls.voicemailList.innerHTML = items
      .map((item) => {
        const cardClass = `priority-${item.priority.level.toLowerCase()}`;
        return `
          <article class="vm-card ${cardClass} ${
            item.id === inboxState.selectedId ? "selected" : ""
          }" data-card-id="${item.id}">
            <div class="vm-card-row">
              <div class="vm-card-title-group">
                <p class="section-label">${item.source} • ${formatTime(item.receivedAt)}</p>
                <h3>${item.extracted.patientName}</h3>
              </div>
              <div class="vm-chip-row">
                <span class="vm-chip priority-${item.priority.level.toLowerCase()}">${item.priority.level}</span>
                ${item.needsReview ? '<span class="vm-chip review">Needs review</span>' : ""}
                <span class="vm-chip status">${item.status}</span>
              </div>
            </div>

            <p class="vm-card-summary">${item.summary}</p>

            <div class="vm-chip-row">
              <span class="vm-badge">${item.intent.label}</span>
              <span class="vm-badge">${item.owner}</span>
              <span class="vm-badge">${item.workflowOutcome}</span>
              <span class="vm-badge">${Math.round(item.confidence * 100)}% confidence</span>
            </div>

            <div class="vm-queue-stats">
              <div class="vm-chip-row">
                <span class="vm-queue-stat">Callback: ${formatPhone(item.extracted.callbackNumber)}</span>
                <span class="vm-queue-stat">Saved ${formatSavedTime(item.estimatedSecondsSaved)}</span>
              </div>
              <button
                class="button button-secondary vm-quick-action"
                type="button"
                data-quick-action="${item.id}"
              >
                ${getQuickActionLabel(item)}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderDetail() {
    const item = getItem(inboxState.selectedId);
    if (!item) {
      inboxEls.detailView.innerHTML = `
        <div class="vm-empty-state">
          <h3>Select a work item</h3>
          <p>The structured details for that voicemail will appear here.</p>
        </div>
      `;
      return;
    }

    const detailFields = [
      ["Patient", item.extracted.patientName],
      [
        "Caller",
        item.extracted.relationship
          ? `${item.extracted.callerName} (${item.extracted.relationship})`
          : item.extracted.callerName,
      ],
      ["Callback number", formatPhone(item.extracted.callbackNumber)],
      ["Preferred contact", item.extracted.communicationPreference],
      ["Date of birth", item.extracted.dob || "Not captured"],
      ["Preferred window", item.extracted.preferredWindow || "Any time"],
      ["Policy applied", item.policyLabel],
      ["Handoff lane", item.handoffChannelLabel],
    ];

    const managementStatusOptions = [
      "New",
      "Triage in progress",
      "Awaiting callback",
      "Awaiting clinician",
      "Resolved",
    ];

    const ownerOptions = [
      "NightWatch",
      "Front desk",
      "Admin",
      "Billing",
      "Scripts queue",
      "Nurse triage",
      "Practice manager",
      "Duty clinician",
    ];

    inboxEls.detailView.innerHTML = `
      <div class="vm-detail-stack">
        <section class="vm-detail-card">
          <div class="vm-detail-heading">
            <div>
              <p class="section-label">${item.source} • ${formatLongDate(item.receivedAt)}</p>
              <h3>${item.extracted.patientName}</h3>
              <div class="vm-detail-chip-row">
                <span class="vm-detail-pill priority-${item.priority.level.toLowerCase()}">${item.priority.level}</span>
                <span class="vm-detail-pill">${item.intent.label}</span>
                <span class="vm-detail-pill">${item.workflowOutcome}</span>
                <span class="vm-detail-pill">${Math.round(item.confidence * 100)}% confidence</span>
              </div>
            </div>
            <div class="vm-detail-pill">${item.status}</div>
          </div>

          <p class="vm-detail-summary">${item.summary}</p>

          <div class="vm-detail-grid">
            ${detailFields
              .map(
                ([label, value]) => `
                  <div class="vm-detail-field">
                    <span>${label}</span>
                    <strong>${value}</strong>
                  </div>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="vm-detail-card vm-section">
          <h4>Recommended next step</h4>
          <p>${item.nextStep.text}</p>
          <div class="vm-chip-row">
            <span class="vm-badge">Due: ${formatDueLabel(item.priority)}</span>
            <span class="vm-badge">Queue: ${item.priority.queue}</span>
            <span class="vm-badge">${item.detailLevelLabel}</span>
          </div>
          <p>${item.patientPromise}</p>
        </section>

        <section class="vm-detail-card vm-section">
          <h4>Why NightWatch prioritised this</h4>
          <ul class="vm-list">
            ${item.urgencyReasons.map((reason) => `<li>${reason}</li>`).join("")}
          </ul>
        </section>

        <section class="vm-detail-card vm-section">
          <h4>What staff still need to decide</h4>
          <ul class="vm-list">
            ${
              item.needsReview || item.missingDetails.length > 0
                ? item.missingDetails.map((detail) => `<li>${detail.text}</li>`).join("")
                : item.automated
                  ? "<li>No staff action is required unless the patient replies or Northside changes the policy and re-runs triage.</li>"
                  : "<li>No blocking gaps detected. Human judgment still owns the final clinical or operational decision.</li>"
            }
          </ul>
        </section>

        <section class="vm-management-card">
          <p class="section-label">Manage item</p>
          <div class="vm-management-grid">
            <label class="field">
              <span>Status</span>
              <select id="vmDetailStatus">
                ${managementStatusOptions
                  .map(
                    (status) =>
                      `<option value="${status}" ${
                        status === item.status ? "selected" : ""
                      }>${status}</option>`,
                  )
                  .join("")}
              </select>
            </label>
            <label class="field">
              <span>Owner</span>
              <select id="vmDetailOwner">
                ${ownerOptions
                  .map(
                    (owner) =>
                      `<option value="${owner}" ${
                        owner === item.owner ? "selected" : ""
                      }>${owner}</option>`,
                  )
                  .join("")}
              </select>
            </label>
            <label class="field">
              <span>Next step</span>
              <select id="vmDetailNextAction">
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
              <textarea id="vmDetailNotes" rows="4" placeholder="Track handoff, callback outcome, or caveats.">${item.notes}</textarea>
            </label>
          </div>
          <div class="vm-management-actions">
            <button class="button button-primary" type="button" data-detail-action="save">Update queue</button>
            <button class="button button-secondary" type="button" data-detail-action="resolve">Mark resolved</button>
            <button class="button button-ghost" type="button" data-detail-action="flag">Flag for human review</button>
          </div>
        </section>

        <section class="vm-transcript-card">
          <h4>Transcript snapshot</h4>
          <p>Full audio stays attached, but staff should usually be able to work from this structured item alone.</p>
          <div class="vm-transcript-box">${item.transcript}</div>
        </section>

        <section class="vm-detail-card vm-section">
          <h4>Activity log</h4>
          <div class="vm-log-list">
            ${item.activityLog
              .map(
                (entry) => `
                  <article class="vm-log-item">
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
    let items = [...inboxState.items];

    if (inboxState.filters.search) {
      items = items.filter((item) =>
        [
          item.extracted.patientName,
          item.extracted.callerName,
          item.summary,
          item.transcript,
          item.intent.label,
          item.source,
        ]
          .join(" ")
          .toLowerCase()
          .includes(inboxState.filters.search),
      );
    }

    if (inboxState.filters.focus === "urgent") {
      items = items.filter((item) => ["Critical", "High"].includes(item.priority.level));
    }

    if (inboxState.filters.focus === "review") {
      items = items.filter((item) => item.needsReview);
    }

    if (inboxState.filters.focus === "today") {
      items = items.filter((item) =>
        ["Medium", "High", "Critical"].includes(item.priority.level),
      );
    }

    if (inboxState.filters.focus === "routine") {
      items = items.filter((item) => item.priority.level === "Low");
    }

    if (inboxState.filters.source !== "all") {
      items = items.filter((item) => item.source === inboxState.filters.source);
    }

    if (inboxState.filters.status !== "all") {
      items = items.filter((item) => item.status === inboxState.filters.status);
    }

    const priorityWeight = {
      Critical: 4,
      High: 3,
      Medium: 2,
      Low: 1,
    };

    items.sort((a, b) => {
      if (inboxState.filters.sortBy === "priority") {
        return (
          priorityWeight[b.priority.level] - priorityWeight[a.priority.level] ||
          a.priority.dueAt - b.priority.dueAt
        );
      }

      if (inboxState.filters.sortBy === "due") {
        return a.priority.dueAt - b.priority.dueAt;
      }

      if (inboxState.filters.sortBy === "oldest") {
        return new Date(a.receivedAt) - new Date(b.receivedAt);
      }

      return new Date(b.receivedAt) - new Date(a.receivedAt);
    });

    return items;
  }

  function ensureSelectedVisible(items) {
    if (items.length === 0) {
      inboxState.selectedId = null;
      return;
    }

    const stillVisible = items.some((item) => item.id === inboxState.selectedId);
    if (!stillVisible) {
      inboxState.selectedId = items[0].id;
    }
  }

  function getItem(id) {
    return inboxState.items.find((item) => item.id === id);
  }

  function setupSourceFilter() {
    const sources = [...new Set(RAW_VOICEMAILS.map((item) => item.source))];
    const markup = sources
      .map((source) => `<option value="${source}">${source}</option>`)
      .join("");
    inboxEls.sourceFilter.insertAdjacentHTML("beforeend", markup);
  }

  function getCurrentSignature() {
    return JSON.stringify(flattenConfig(state.config));
  }

  function getQuickActionLabel(item) {
    if (item.priority.level === "Critical") {
      return "Escalate now";
    }

    if (item.status === "Resolved") {
      return "Review closure";
    }

    if (item.needsReview) {
      return "Review details";
    }

    if (item.intent.id === "billing") {
      return "Send billing";
    }

    if (item.intent.id === "scheduling") {
      return "Move booking";
    }

    return "Start task";
  }

  function mentionsControlledMedication(transcript) {
    return CONTROLLED_MEDICATION_HINTS.some((item) => transcript.includes(item));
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
      timeZone: VOICEMAIL_TIMEZONE,
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(value));
  }

  function formatLongDate(value) {
    return new Intl.DateTimeFormat("en-AU", {
      timeZone: VOICEMAIL_TIMEZONE,
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(value));
  }
}
