export const SOURCE_CHANNELS = [
  'LinkedIn',
  'WhatsApp/Telegram',
  'Job Portal',
  'Faculty/Senior',
  'Official Site',
  'Other',
];

export const OFFICIAL_SOURCE_STATUSES = [
  {
    id: 'official',
    label: 'Found on Official Site',
    shortLabel: 'Official Site',
    description: 'Listing appears directly on the company’s official domain or careers portal.',
  },
  {
    id: 'shared',
    label: 'Only Shared Post',
    shortLabel: 'Shared Post',
    description: 'Forwarded message or third-party post without an official career link yet.',
  },
  {
    id: 'needs_checking',
    label: 'Source Not Provided / Needs Checking',
    shortLabel: 'Needs Checking',
    description: 'No verifiable source link was included in the listing.',
  },
];

export const TERMS_ITEMS = [
  {
    id: 'responsibilities',
    label: 'Clear Role Responsibilities & Actual Tasks',
    hint: 'Specific day-to-day engineering, design, or analytical work is described.',
  },
  {
    id: 'eligibility',
    label: 'Student Eligibility & Required Skills',
    hint: 'Target degree/year, prerequisites, or expected skill stack are stated.',
  },
  {
    id: 'location_duration',
    label: 'Location / Remote Mode & Duration',
    hint: 'Work mode (remote/hybrid/on-site), city, and internship length are clear.',
  },
  {
    id: 'stipend',
    label: 'Stipend or Unpaid Terms Clearly Stated',
    hint: 'Exact compensation range or transparent unpaid terms are written upfront.',
  },
  {
    id: 'deadline',
    label: 'Active Application Deadline & Listing Freshness',
    hint: 'Recent posting date and a clear closing window (not an endlessly recycled link).',
  },
  {
    id: 'supervisor',
    label: 'Supervisor / Team / Organisation Context',
    hint: 'Mentions the team, department, mentor, or verifiable organisation profile.',
  },
];

export const CONTACT_CHANNELS = [
  {
    id: 'official_email',
    label: 'Official Company Email/Portal',
    bucket: 'present',
  },
  {
    id: 'personal_email',
    label: 'Personal Email (Gmail/Yahoo)',
    bucket: 'needs_verification',
  },
  {
    id: 'whatsapp_phone',
    label: 'WhatsApp / Phone Only',
    bucket: 'needs_verification',
  },
  {
    id: 'not_listed',
    label: 'Not Listed',
    bucket: 'missing',
  },
];

export const RED_FLAG_SIGNALS = [
  {
    id: 'upfront_fee',
    label: 'Asks for upfront registration/training/certificate fee',
    severity: 'high',
  },
  {
    id: 'sensitive_info',
    label: 'Requests sensitive personal info too early (Aadhaar, PAN, bank details)',
    severity: 'high',
  },
  {
    id: 'conflicting_details',
    label: 'Conflicting details across duplicate listings (stipend, dates, or form links)',
    severity: 'medium',
  },
  {
    id: 'high_urgency',
    label: 'High-pressure urgency ("Apply in 1 hour / limited seats")',
    severity: 'medium',
  },
  {
    id: 'title_mismatch',
    label: 'Attractive tech title but description sounds like sales/promotion',
    severity: 'medium',
  },
];

export const DECISION_OPTIONS = [
  {
    id: 'continue',
    title: 'Continue Carefully',
    description: 'Apply through the official company channel and keep a record of the date applied.',
    badge: 'Continue',
    tone: 'teal',
  },
  {
    id: 'verify',
    title: 'Pause & Verify Before Applying',
    description: 'Cross-check missing or conflicting details independently before submitting any form.',
    badge: 'Verify',
    tone: 'amber',
  },
  {
    id: 'exit',
    title: 'Do Not Share Info / Exit',
    description: 'Recommended when fee demands, early sensitive data requests, or severe mismatches appear.',
    badge: 'Paused / Exit',
    tone: 'coral',
  },
];

export const WARNING_SIGNS_GUIDE = {
  warningSigns: [
    {
      title: 'Upfront Fees or Paid "Training Certificates"',
      detail: 'Legitimate internships do not ask students to pay registration, onboarding, or certificate fees.',
    },
    {
      title: 'Personal Email Domains for Official Hiring',
      detail: 'Be cautious when a known company supposedly recruits via Gmail/Yahoo or an unverified Google Form.',
    },
    {
      title: 'Artificial Urgency & Pressure',
      detail: 'Messages saying "Only 5 slots left — apply in 30 mins" discourage students from checking details.',
    },
    {
      title: 'Vague Role Descriptions / Title Mismatch',
      detail: 'Titles like "Software Intern" that actually describe marketing, referrals, or cold outreach.',
    },
    {
      title: 'Expired or Reposted Links with Conflicting Terms',
      detail: 'Stipend, dates, or application links differ between WhatsApp forwards, job boards, and the official site.',
    },
  ],
  verificationSteps: [
    {
      step: '1. Search the Official Careers Page Separately',
      detail: 'Open a new tab and search the company’s official website directly instead of clicking forwarded shortlinks.',
    },
    {
      step: '2. Check LinkedIn Employee & Recruiter Profiles',
      detail: 'Verify that the recruiter or team actually works at the organisation and has a consistent history.',
    },
    {
      step: '3. Ask Seniors or Alumni',
      detail: 'Share the listing summary with a senior who has interned there or in your department’s student group.',
    },
    {
      step: '4. Consult the LPU T&P Cell',
      detail: 'If unsure about an off-campus offer or bond/fee clause, check with LPU Training & Placement Cell before sharing documents.',
    },
  ],
};

export function createEmptyEvaluation() {
  return {
    id: `chk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    roleTitle: '',
    companyName: '',
    sourceChannel: '',
    officialSourceStatus: '',
    listingUrl: '',
    sourceNote: '',
    terms: {
      responsibilities: null,
      eligibility: null,
      location_duration: null,
      stipend: null,
      deadline: null,
      supervisor: null,
    },
    termsNote: '',
    contactChannel: '',
    redFlags: [],
    contactNote: '',
    decision: '',
    updatedAt: new Date().toISOString(),
  };
}

export const SAMPLE_PRESETS = [
  {
    key: 'whatsapp',
    badge: 'Preset 1 • WhatsApp Forward',
    title: 'WhatsApp Group Post',
    subtitle: '"Urgent Hiring — Remote Tech Intern" (vague tasks, Gmail, missing deadline)',
    tone: 'coral',
    data: {
      roleTitle: 'Remote Tech Intern',
      companyName: 'NextGen Cloud Solutions',
      sourceChannel: 'WhatsApp/Telegram',
      officialSourceStatus: 'needs_checking',
      listingUrl: '',
      sourceNote: 'Forwarded in a 2nd-year unofficial Telegram/WhatsApp group with a short bit.ly form.',
      terms: {
        responsibilities: 'unclear',
        eligibility: 'present',
        location_duration: 'present',
        stipend: 'unclear',
        deadline: 'missing',
        supervisor: 'missing',
      },
      termsNote: 'Says "Up to ₹15,000 performance-based" without explaining tasks or team.',
      contactChannel: 'personal_email',
      redFlags: ['high_urgency', 'title_mismatch'],
      contactNote: 'Contact listed as hiring.nextgen2026@gmail.com; asks to apply within 2 hours.',
      decision: 'verify',
    },
  },
  {
    key: 'duplicate',
    badge: 'Preset 2 • Job Board Mismatch',
    title: 'Job Board Duplicate',
    subtitle: '"Software Intern — Conflicting Stipend" (mismatched deadline & stipend)',
    tone: 'amber',
    data: {
      roleTitle: 'Software Engineering Intern',
      companyName: 'FinStack Technologies',
      sourceChannel: 'Job Portal',
      officialSourceStatus: 'shared',
      listingUrl: 'https://example-jobboard.com/finstack-intern',
      sourceNote: 'Found on a third-party job aggregator; official site lists a different closing date.',
      terms: {
        responsibilities: 'present',
        eligibility: 'present',
        location_duration: 'present',
        stipend: 'unclear',
        deadline: 'unclear',
        supervisor: 'missing',
      },
      termsNote: 'Aggregator says ₹18,000/mo, but another post says ₹10,000/mo.',
      contactChannel: 'not_listed',
      redFlags: ['conflicting_details'],
      contactNote: 'Redirects to an external form instead of finstack.in/careers.',
      decision: 'verify',
    },
  },
  {
    key: 'official',
    badge: 'Preset 3 • Official Careers Page',
    title: 'Official Career Page Listing',
    subtitle: '"Summer SDE Intern" (complete details, official domain, clear eligibility)',
    tone: 'teal',
    data: {
      roleTitle: 'Summer SDE Intern (2026)',
      companyName: 'Atlassian India',
      sourceChannel: 'Official Site',
      officialSourceStatus: 'official',
      listingUrl: 'https://www.atlassian.com/company/careers/students',
      sourceNote: 'Opened directly from the company’s official careers portal.',
      terms: {
        responsibilities: 'present',
        eligibility: 'present',
        location_duration: 'present',
        stipend: 'present',
        deadline: 'present',
        supervisor: 'present',
      },
      termsNote: 'Clear 10–12 week Bengaluru/Remote hybrid structure and B.Tech 2027 batch eligibility.',
      contactChannel: 'official_email',
      redFlags: [],
      contactNote: 'Application submitted via official ATS portal with @atlassian.com confirmation.',
      decision: 'continue',
    },
  },
];

export function computeEvidenceBuckets(evaluation) {
  const present = [];
  const missingOrUnclear = [];
  const needsVerification = [];

  let missingCount = 0;
  let unclearCount = 0;

  // Step 1: Official source status
  if (evaluation.officialSourceStatus === 'official') {
    present.push('Official company site / careers page confirmed');
  } else if (evaluation.officialSourceStatus === 'shared') {
    missingOrUnclear.push('Only seen as a shared post (official source not yet confirmed)');
    unclearCount += 1;
  } else if (evaluation.officialSourceStatus === 'needs_checking') {
    needsVerification.push('Original source not provided — verify on official company site');
  } else {
    missingOrUnclear.push('Official source status not checked yet');
    missingCount += 1;
  }

  // Step 2: Terms items
  TERMS_ITEMS.forEach((item) => {
    const val = evaluation.terms?.[item.id];
    if (val === 'present') {
      present.push(item.label);
    } else if (val === 'missing') {
      missingOrUnclear.push(`${item.label} (Missing)`);
      missingCount += 1;
    } else if (val === 'unclear') {
      missingOrUnclear.push(`${item.label} (Unclear)`);
      unclearCount += 1;
    } else {
      missingOrUnclear.push(`${item.label} (Not checked yet)`);
      missingCount += 1;
    }
  });

  // Step 3: Recruiter contact channel
  const contact = CONTACT_CHANNELS.find((c) => c.id === evaluation.contactChannel);
  if (contact) {
    if (contact.bucket === 'present') {
      present.push(`Recruiter contact: ${contact.label}`);
    } else if (contact.bucket === 'missing') {
      missingOrUnclear.push(`Recruiter contact: ${contact.label}`);
      missingCount += 1;
    } else {
      needsVerification.push(`Recruiter contact uses ${contact.label}`);
    }
  } else {
    missingOrUnclear.push('Recruiter contact channel not checked yet');
    missingCount += 1;
  }

  // Step 3: Caution / Red-Flag signals
  (evaluation.redFlags || []).forEach((flagId) => {
    const flag = RED_FLAG_SIGNALS.find((f) => f.id === flagId);
    if (flag) {
      needsVerification.push(flag.label);
    }
  });

  return {
    present,
    missingOrUnclear,
    needsVerification,
    counts: {
      present: present.length,
      missing: missingCount,
      unclear: unclearCount,
      missingOrUnclear: missingOrUnclear.length,
      needsVerification: needsVerification.length,
    },
  };
}

export function generateTailoredVerificationSteps(evaluation, buckets) {
  const steps = [];

  if (evaluation.officialSourceStatus !== 'official') {
    steps.push("Search the company's official careers page independently in a new browser tab.");
  }

  if (
    evaluation.contactChannel === 'personal_email' ||
    evaluation.contactChannel === 'whatsapp_phone' ||
    evaluation.contactChannel === 'not_listed'
  ) {
    steps.push('Confirm whether the company actually hires through an official domain email or ATS portal.');
  }

  if (evaluation.terms?.deadline !== 'present' || evaluation.terms?.stipend !== 'present') {
    steps.push('Confirm the active application deadline and exact stipend/unpaid terms in writing.');
  }

  if (evaluation.redFlags?.includes('conflicting_details')) {
    steps.push('Compare the stipend, dates, and form URL against the primary company listing.');
  }

  if (evaluation.redFlags?.includes('upfront_fee') || evaluation.redFlags?.includes('sensitive_info')) {
    steps.push('Do NOT pay any registration/training fee or share Aadhaar, PAN, or bank details.');
  }

  if (buckets.needsVerification.length > 0 || buckets.missingOrUnclear.length > 1) {
    steps.push('Ask a senior, alumnus, or the LPU Training & Placement (T&P) Cell for a second opinion.');
  }

  if (steps.length === 0) {
    steps.push('Apply directly through the official careers portal and save a screenshot/date of your application.');
  }

  return steps;
}

export function formatWhatsAppSummary(evaluation, buckets) {
  const role = evaluation.roleTitle?.trim() || 'Untitled Role';
  const company = evaluation.companyName?.trim() || 'Unspecified Company';
  const decisionObj = DECISION_OPTIONS.find((d) => d.id === evaluation.decision);

  const lines = [
    `*Internship Evidence Check — Second Opinion*`,
    `Role: ${role}`,
    `Company: ${company}`,
    `Found via: ${evaluation.sourceChannel || 'Not specified'}`,
    ``,
    `• Details Present: ${buckets.counts.present}`,
    `• Missing / Unclear: ${buckets.counts.missingOrUnclear}`,
    `• Needs Independent Verification: ${buckets.counts.needsVerification}`,
  ];

  if (buckets.needsVerification.length > 0) {
    lines.push('', '*Items Needing Verification:*');
    buckets.needsVerification.forEach((item) => lines.push(`- ${item}`));
  }

  if (buckets.missingOrUnclear.length > 0) {
    lines.push('', '*Missing or Unclear:*');
    buckets.missingOrUnclear.slice(0, 4).forEach((item) => lines.push(`- ${item}`));
  }

  if (decisionObj) {
    lines.push('', `My Current Next Step: *${decisionObj.title}*`);
  }

  lines.push('', '_Checked via INT335 P24 Evidence Checklist (Decision aid only)_');
  return lines.join('\n');
}
