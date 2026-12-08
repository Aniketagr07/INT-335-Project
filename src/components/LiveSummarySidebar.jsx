import { CheckCircle2, AlertCircle, ShieldAlert, Info } from 'lucide-react';
import { computeEvidenceBuckets } from '../data/checklistData';

export default function LiveSummarySidebar({ evaluation, currentStep, onJumpStep }) {
  const buckets = computeEvidenceBuckets(evaluation);
  const roleLabel = evaluation.roleTitle?.trim() || 'Untitled Internship';
  const companyLabel = evaluation.companyName?.trim() || 'Company not entered';

  return (
    <aside className="no-print lg:sticky lg:top-20 space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Live Evidence Tracker
            </p>
            <h3 className="font-display mt-0.5 truncate text-base font-bold text-[#0F2544]">
              {roleLabel}
            </h3>
            <p className="truncate text-xs text-slate-500">{companyLabel}</p>
          </div>
          {currentStep < 4 && (
            <button
              type="button"
              onClick={() => onJumpStep(4)}
              className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#0F2544] hover:bg-slate-100"
            >
              View Summary
            </button>
          )}
        </div>

        {/* Status Count Pills */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-teal-200/80 bg-teal-50/70 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              Details Present
            </span>
            <span className="rounded-full bg-[#0D9488] px-2.5 py-0.5 text-xs font-bold text-white">
              {buckets.counts.present}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-amber-200/80 bg-amber-50/70 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309]">
              <AlertCircle className="h-4 w-4 text-[#D97706]" />
              Missing or Unclear
            </span>
            <span className="rounded-full bg-[#D97706] px-2.5 py-0.5 text-xs font-bold text-white">
              {buckets.counts.missingOrUnclear}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-rose-200/80 bg-rose-50/70 px-3.5 py-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#BE123C]">
              <ShieldAlert className="h-4 w-4 text-[#E11D48]" />
              Needs Verification
            </span>
            <span className="rounded-full bg-[#E11D48] px-2.5 py-0.5 text-xs font-bold text-white">
              {buckets.counts.needsVerification}
            </span>
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-4 border-t border-slate-100 pt-3.5">
          <p className="text-[11px] font-semibold text-slate-500">Status Badge Guide</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] border border-teal-200">
              Present
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-[#D97706] border border-amber-200">
              Missing
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 border border-slate-200">
              Unclear
            </span>
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-[#E11D48] border border-rose-200">
              Needs Verification
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-xs leading-relaxed text-slate-600">
        <div className="flex items-start gap-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2544]" />
          <p>
            <strong className="text-[#0F2544]">Decision Aid Only:</strong> No automated "Genuine"
            or "Fake" verdict is issued. Use this summary to decide what to double-check before
            sharing personal details.
          </p>
        </div>
      </div>
    </aside>
  );
}
