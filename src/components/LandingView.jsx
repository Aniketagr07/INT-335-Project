import {
  ArrowRight,
  Clock,
  Info,
  ShieldAlert,
  FileSearch,
  Building2,
  Sparkles,
} from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/checklistData';

const PRESET_STYLES = {
  coral: {
    badge: 'bg-rose-50 text-[#E11D48] border-rose-200',
    iconBg: 'bg-rose-50 text-[#E11D48]',
    Icon: ShieldAlert,
  },
  amber: {
    badge: 'bg-amber-50 text-[#D97706] border-amber-200',
    iconBg: 'bg-amber-50 text-[#D97706]',
    Icon: FileSearch,
  },
  teal: {
    badge: 'bg-teal-50 text-[#0D9488] border-teal-200',
    iconBg: 'bg-teal-50 text-[#0D9488]',
    Icon: Building2,
  },
};

export default function LandingView({ onStartNew, onLoadPreset, onOpenGuide }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero Card */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/90 px-3.5 py-1.5 text-xs font-semibold text-[#B45309]">
          <Info className="h-3.5 w-3.5 shrink-0" />
          <span>Decision aid only — does not officially certify employers.</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-extrabold tracking-tight text-[#0F2544] sm:text-5xl">
          Is This Internship Real?
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          A structured evidence checklist to review off-campus internship listings before you apply
          or share personal details.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onStartNew}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2544] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1A365D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488] sm:text-base"
          >
            <span>Start New Listing Check</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-semibold text-[#0F2544] transition hover:bg-slate-100"
          >
            <span>Read Warning Signs Guide</span>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
            Under 90 seconds per listing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
            Zero login • Saved privately in your browser
          </span>
        </div>
      </section>

      {/* Sample Listings Section */}
      <section className="mt-8">
        <div className="mb-4 flex items-baseline justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F2544] sm:text-xl">
              Try a Sample Listing
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Load a realistic scenario to see how evidence tracking works before checking your own link.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SAMPLE_PRESETS.map((preset) => {
            const style = PRESET_STYLES[preset.tone];
            const Icon = style.Icon;
            return (
              <button
                key={preset.key}
                type="button"
                onClick={() => onLoadPreset(preset)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D9488]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.badge}`}
                    >
                      {preset.badge}
                    </span>
                    <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${style.iconBg}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-base font-bold text-[#0F2544] group-hover:text-[#0D9488]">
                    {preset.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {preset.subtitle}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2544] group-hover:text-[#0D9488]">
                  Load into checklist
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
