import { X, Trash2, FolderOpen, Calendar, BookmarkCheck } from 'lucide-react';
import { computeEvidenceBuckets, DECISION_OPTIONS } from '../data/checklistData';

export default function SavedChecksDrawer({
  open,
  onClose,
  savedChecks,
  onLoadCheck,
  onDeleteCheck,
}) {
  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#0F2544]/40 backdrop-blur-xs">
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Saved internship checks"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-[#0D9488]" />
            <h2 className="font-display text-lg font-bold text-[#0F2544]">
              Saved Listings ({savedChecks.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved listings"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F2544]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {savedChecks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-sm font-semibold text-[#0F2544]">No saved checks yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Complete a checklist and click &quot;Save to My Checked Listings&quot; to compare
                internships here.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {savedChecks.map((item) => {
                const buckets = computeEvidenceBuckets(item);
                const decisionObj = DECISION_OPTIONS.find((d) => d.id === item.decision);
                const dateLabel = item.updatedAt
                  ? new Date(item.updatedAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Saved';

                const decisionStyle =
                  decisionObj?.tone === 'teal'
                    ? 'bg-teal-50 text-[#0D9488] border-teal-200'
                    : decisionObj?.tone === 'amber'
                    ? 'bg-amber-50 text-[#D97706] border-amber-200'
                    : decisionObj?.tone === 'coral'
                    ? 'bg-rose-50 text-[#E11D48] border-rose-200'
                    : 'bg-slate-100 text-slate-600 border-slate-200';

                return (
                  <li
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display truncate text-sm font-bold text-[#0F2544]">
                          {item.roleTitle?.trim() || 'Untitled Role'}
                        </h3>
                        <p className="truncate text-xs text-slate-500">
                          {item.companyName?.trim() || 'Unspecified Company'}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${decisionStyle}`}
                      >
                        {decisionObj ? decisionObj.badge : 'In Progress'}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                      <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[#0D9488]">
                        Present: {buckets.counts.present}
                      </span>
                      <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[#D97706]">
                        Missing/Unclear: {buckets.counts.missingOrUnclear}
                      </span>
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[#E11D48]">
                        Flags: {buckets.counts.needsVerification}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="h-3 w-3" />
                        {dateLabel}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onLoadCheck(item)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#0F2544] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1A365D]"
                        >
                          <FolderOpen className="h-3.5 w-3.5" />
                          Open
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCheck(item.id)}
                          aria-label="Delete saved check"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-[#E11D48]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
