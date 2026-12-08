import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Edit3,
  Info,
  Printer,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
} from 'lucide-react';
import {
  SOURCE_CHANNELS,
  OFFICIAL_SOURCE_STATUSES,
  TERMS_ITEMS,
  CONTACT_CHANNELS,
  RED_FLAG_SIGNALS,
  DECISION_OPTIONS,
  computeEvidenceBuckets,
  generateTailoredVerificationSteps,
  formatWhatsAppSummary,
} from '../data/checklistData';

const STEPS = [
  { num: 1, label: 'Source Basics' },
  { num: 2, label: 'Role & Terms' },
  { num: 3, label: 'Contact & Flags' },
  { num: 4, label: 'Evidence Summary' },
];

function CollapsibleNote({ label, value, onChange, placeholder }) {
  const [open, setOpen] = useState(Boolean(value));

  return (
    <div className="mt-4 border-t border-slate-100 pt-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F2544]"
      >
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        <span>{label}</span>
        {value?.trim() && !open && (
          <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-[#0D9488]">
            Added
          </span>
        )}
      </button>
      {open && (
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm text-[#0F2544] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
        />
      )}
    </div>
  );
}

export default function ChecklistWizard({
  evaluation,
  currentStep,
  onStepChange,
  onChangeEvaluation,
  onSaveCheck,
  savedSuccess,
}) {
  const [copied, setCopied] = useState(false);

  const buckets = computeEvidenceBuckets(evaluation);
  const tailoredSteps = generateTailoredVerificationSteps(evaluation, buckets);

  const updateField = (field, value) => {
    onChangeEvaluation({ ...evaluation, [field]: value });
  };

  const updateTerm = (termId, status) => {
    onChangeEvaluation({
      ...evaluation,
      terms: {
        ...evaluation.terms,
        [termId]: evaluation.terms?.[termId] === status ? null : status,
      },
    });
  };

  const toggleRedFlag = (flagId) => {
    const current = evaluation.redFlags || [];
    const next = current.includes(flagId)
      ? current.filter((id) => id !== flagId)
      : [...current, flagId];
    onChangeEvaluation({ ...evaluation, redFlags: next });
  };

  const handleCopySummary = async () => {
    const text = formatWhatsAppSummary(evaluation, buckets);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback copy method
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5">
      {/* 4-Step Progress Stepper */}
      <nav
        aria-label="Checklist progress"
        className="no-print rounded-2xl border border-slate-200 bg-white p-3 shadow-xs sm:p-4"
      >
        <ol className="grid grid-cols-4 gap-1.5 sm:gap-3">
          {STEPS.map((step) => {
            const isActive = currentStep === step.num;
            const isDone = currentStep > step.num;
            return (
              <li key={step.num}>
                <button
                  type="button"
                  onClick={() => onStepChange(step.num)}
                  className={`flex w-full flex-col items-start rounded-xl px-2.5 py-2 text-left transition sm:px-3 ${
                    isActive
                      ? 'bg-[#0F2544] text-white shadow-xs'
                      : isDone
                      ? 'bg-teal-50/80 text-[#0F766E] hover:bg-teal-100/70'
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                    Step {step.num}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-xs font-semibold sm:text-sm">
                    {step.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* STEP 1: Listing & Source Basics */}
      {currentStep === 1 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold text-[#0F2544]">
              Step 1 — Listing & Source Basics
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              No official link doesn&apos;t automatically mean fake — mark &apos;Needs Checking&apos;
              and verify independently.
            </p>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="roleTitle" className="block text-xs font-semibold text-[#0F2544]">
                Role Title
              </label>
              <input
                id="roleTitle"
                type="text"
                value={evaluation.roleTitle}
                onChange={(e) => updateField('roleTitle', e.target.value)}
                placeholder="e.g., Frontend / SDE Intern"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F2544] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="companyName" className="block text-xs font-semibold text-[#0F2544]">
                Company / Organisation Name
              </label>
              <input
                id="companyName"
                type="text"
                value={evaluation.companyName}
                onChange={(e) => updateField('companyName', e.target.value)}
                placeholder="e.g., Acme Labs"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F2544] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5">
            <span className="block text-xs font-semibold text-[#0F2544]">
              Where did you find this listing?
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {SOURCE_CHANNELS.map((channel) => {
                const selected = evaluation.sourceChannel === channel;
                return (
                  <button
                    key={channel}
                    type="button"
                    onClick={() => updateField('sourceChannel', selected ? '' : channel)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-[#0F2544] bg-[#0F2544] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {channel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <span className="block text-xs font-semibold text-[#0F2544]">
              Official Website / Original Source Status
            </span>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
              {OFFICIAL_SOURCE_STATUSES.map((status) => {
                const selected = evaluation.officialSourceStatus === status.id;
                const activeStyles =
                  status.id === 'official'
                    ? 'border-[#0D9488] bg-teal-50 text-[#0F766E]'
                    : status.id === 'shared'
                    ? 'border-[#D97706] bg-amber-50 text-[#B45309]'
                    : 'border-[#E11D48] bg-rose-50 text-[#BE123C]';

                return (
                  <button
                    key={status.id}
                    type="button"
                    onClick={() =>
                      updateField('officialSourceStatus', selected ? '' : status.id)
                    }
                    className={`rounded-xl border p-3 text-left transition ${
                      selected
                        ? activeStyles
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="block text-xs font-bold">{status.label}</span>
                    <span className="mt-1 block text-[11px] leading-snug opacity-80">
                      {status.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="listingUrl" className="block text-xs font-semibold text-[#0F2544]">
              Listing or Official Careers Link <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="listingUrl"
              type="url"
              value={evaluation.listingUrl}
              onChange={(e) => updateField('listingUrl', e.target.value)}
              placeholder="https://company.com/careers/intern"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-[#0F2544] placeholder:text-slate-400 focus:border-[#0D9488] focus:bg-white focus:outline-none"
            />
          </div>

          <CollapsibleNote
            label="Add optional note about source"
            value={evaluation.sourceNote}
            onChange={(val) => updateField('sourceNote', val)}
            placeholder="e.g., Shared by a classmate on WhatsApp; need to check official careers page."
          />
        </section>
      )}

      {/* STEP 2: Role & Terms Completeness */}
      {currentStep === 2 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold text-[#0F2544]">
              Step 2 — Role & Terms Completeness
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Tap what you can clearly see in the listing — skip anything you haven&apos;t checked yet.
            </p>
          </div>

          <div className="mt-4 divide-y divide-slate-100">
            {TERMS_ITEMS.map((item) => {
              const currentVal = evaluation.terms?.[item.id];
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-sm font-semibold text-[#0F2544]">{item.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.hint}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label={item.label}>
                    <button
                      type="button"
                      onClick={() => updateTerm(item.id, 'present')}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        currentVal === 'present'
                          ? 'border-[#0D9488] bg-[#0D9488] text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-[#0D9488]'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      onClick={() => updateTerm(item.id, 'missing')}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        currentVal === 'missing'
                          ? 'border-[#D97706] bg-[#D97706] text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-[#D97706]'
                      }`}
                    >
                      Missing
                    </button>
                    <button
                      type="button"
                      onClick={() => updateTerm(item.id, 'unclear')}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                        currentVal === 'unclear'
                          ? 'border-slate-700 bg-slate-700 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-800'
                      }`}
                    >
                      Unclear
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <CollapsibleNote
            label="Add optional note on role or stipend terms"
            value={evaluation.termsNote}
            onChange={(val) => updateField('termsNote', val)}
            placeholder="e.g., Stipend says 'performance-based' with no base figure."
          />
        </section>
      )}

      {/* STEP 3: Recruiter Contact & Red-Flag Signals */}
      {currentStep === 3 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold text-[#0F2544]">
              Step 3 — Recruiter Contact & Red-Flag Signals
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Check how the recruiter asks you to apply and flag any caution signals you notice.
            </p>
          </div>

          <div className="mt-5">
            <span className="block text-xs font-semibold text-[#0F2544]">
              Recruiter Contact Channel
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {CONTACT_CHANNELS.map((channel) => {
                const selected = evaluation.contactChannel === channel.id;
                const activeClass =
                  channel.bucket === 'present'
                    ? 'border-[#0D9488] bg-teal-50 text-[#0F766E]'
                    : channel.bucket === 'missing'
                    ? 'border-[#D97706] bg-amber-50 text-[#B45309]'
                    : 'border-[#E11D48] bg-rose-50 text-[#BE123C]';

                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() =>
                      updateField('contactChannel', selected ? '' : channel.id)
                    }
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition sm:text-sm ${
                      selected
                        ? activeClass
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {channel.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6">
            <span className="block text-xs font-semibold text-[#0F2544]">
              Caution / Red-Flag Signals (mark if any apply)
            </span>
            <div className="mt-2.5 space-y-2">
              {RED_FLAG_SIGNALS.map((flag) => {
                const checked = (evaluation.redFlags || []).includes(flag.id);
                return (
                  <label
                    key={flag.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                      checked
                        ? 'border-[#E11D48] bg-rose-50/70 text-[#9F1239]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleRedFlag(flag.id)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#E11D48]"
                    />
                    <span className="text-xs font-medium leading-snug sm:text-sm">
                      {flag.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <CollapsibleNote
            label="Add optional note on recruiter contact or red flags"
            value={evaluation.contactNote}
            onChange={(val) => updateField('contactNote', val)}
            placeholder="e.g., Recruiter emailed from a Gmail address asking for ₹499 registration fee."
          />
        </section>
      )}

      {/* STEP 4: Evidence Summary & Next-Step Decision Aid */}
      {currentStep === 4 && (
        <section className="print-card space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
          {/* Ethical Decision Aid Banner */}
          <div className="rounded-xl border border-slate-200 bg-[#0F2544] p-4 text-white">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
              <div>
                <h2 className="font-display text-sm font-bold sm:text-base">
                  Evidence Summary — Decision Aid Only (Not Official Verification)
                </h2>
                <p className="mt-0.5 text-xs text-slate-200">
                  Reviewing{' '}
                  <strong className="text-white">
                    {evaluation.roleTitle?.trim() || 'Untitled Role'}
                  </strong>{' '}
                  at{' '}
                  <strong className="text-white">
                    {evaluation.companyName?.trim() || 'Unspecified Company'}
                  </strong>
                  . This checklist organizes what is visible vs. what needs checking.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Visual Summary Buckets */}
          <div className="grid gap-4 md:grid-cols-3">
            {/* Bucket 1: Present */}
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E]">
                  <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
                  Details Present
                </span>
                <span className="rounded-full bg-[#0D9488] px-2.5 py-0.5 text-xs font-bold text-white">
                  {buckets.counts.present}
                </span>
              </div>
              {buckets.present.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {buckets.present.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-slate-500">No verified details marked present yet.</p>
              )}
            </div>

            {/* Bucket 2: Missing or Unclear */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B45309]">
                  <AlertCircle className="h-4 w-4 text-[#D97706]" />
                  Missing or Unclear
                </span>
                <span className="rounded-full bg-[#D97706] px-2.5 py-0.5 text-xs font-bold text-white">
                  {buckets.counts.missingOrUnclear}
                </span>
              </div>
              {buckets.missingOrUnclear.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {buckets.missingOrUnclear.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-slate-500">All checked terms look clear.</p>
              )}
            </div>

            {/* Bucket 3: Needs Independent Verification */}
            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#BE123C]">
                  <ShieldAlert className="h-4 w-4 text-[#E11D48]" />
                  Needs Verification
                </span>
                <span className="rounded-full bg-[#E11D48] px-2.5 py-0.5 text-xs font-bold text-white">
                  {buckets.counts.needsVerification}
                </span>
              </div>
              {buckets.needsVerification.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                  {buckets.needsVerification.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-xs text-slate-500">No caution flags marked.</p>
              )}
            </div>
          </div>

          {/* Recommended Next-Step Action Cards */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#0F2544] sm:text-base">
              Choose Your Next Step
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Select an action to log your decision in your saved history.
            </p>

            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {DECISION_OPTIONS.map((opt) => {
                const selected = evaluation.decision === opt.id;
                const selectedStyles =
                  opt.tone === 'teal'
                    ? 'border-[#0D9488] bg-teal-50/80 ring-1 ring-[#0D9488]'
                    : opt.tone === 'amber'
                    ? 'border-[#D97706] bg-amber-50/80 ring-1 ring-[#D97706]'
                    : 'border-[#E11D48] bg-rose-50/80 ring-1 ring-[#E11D48]';

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateField('decision', opt.id)}
                    className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                      selected
                        ? selectedStyles
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F2544]">{opt.title}</span>
                        {selected && <Check className="h-4 w-4 shrink-0 text-[#0F2544]" />}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {opt.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tailored Mini-Checklist when Pause & Verify is selected (or always helpful when flags exist) */}
            {(evaluation.decision === 'verify' || buckets.counts.needsVerification > 0) && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                <p className="text-xs font-bold text-[#B45309]">
                  Tailored Verification Mini-Checklist
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  {tailoredSteps.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="mt-0.5 text-[#D97706]">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="no-print flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onSaveCheck}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F2544] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1A365D] sm:text-sm"
            >
              {savedSuccess ? <Check className="h-4 w-4 text-[#5EEAD4]" /> : <BookmarkPlus className="h-4 w-4" />}
              <span>{savedSuccess ? 'Saved to History!' : 'Save to My Checked Listings'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2544] transition hover:bg-slate-50 sm:text-sm"
            >
              {copied ? <Check className="h-4 w-4 text-[#0D9488]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied for WhatsApp!' : 'Copy Summary for Second Opinion'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#0F2544] transition hover:bg-slate-50 sm:text-sm"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={() => onStepChange(1)}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#0F2544] sm:text-sm"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Answers</span>
            </button>
          </div>
        </section>
      )}

      {/* Back / Next Navigation */}
      <div className="no-print flex items-center justify-between pt-1">
        <button
          type="button"
          onClick={() => onStepChange(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2544] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        {currentStep < 4 && (
          <button
            type="button"
            onClick={() => onStepChange(currentStep + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2544] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1A365D]"
          >
            <span>{currentStep === 3 ? 'View Evidence Summary' : 'Next Step'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
