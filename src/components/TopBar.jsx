import { ShieldCheck, Plus, BookmarkCheck, AlertTriangle } from 'lucide-react';

export default function TopBar({
  savedCount,
  onNewCheck,
  onOpenSaved,
  onOpenGuide,
  onGoHome,
}) {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] rounded-lg"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2544] text-white shadow-xs">
            <ShieldCheck className="h-5 w-5 text-[#5EEAD4]" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-sm font-bold text-[#0F2544] sm:text-base">
              Is This Internship Real?
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              INT335 P24 • Evidence Checklist v2.0
            </span>
          </div>
        </button>

        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Quick actions">
          <button
            type="button"
            onClick={onNewCheck}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2544] px-2.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1A365D] sm:px-3 sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden xs:inline sm:inline">New Check</span>
          </button>

          <button
            type="button"
            onClick={onOpenSaved}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F2544] transition hover:bg-slate-50 sm:px-3 sm:text-sm"
          >
            <BookmarkCheck className="h-4 w-4 text-[#0D9488]" />
            <span className="hidden md:inline">Saved Checks</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-[#0F2544]">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F2544] transition hover:bg-slate-50 sm:px-3 sm:text-sm"
          >
            <AlertTriangle className="h-4 w-4 text-[#D97706]" />
            <span className="hidden sm:inline">Warning Signs Guide</span>
            <span className="sm:hidden">Guide</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
