import { X, AlertTriangle, ShieldCheck } from 'lucide-react';
import { WARNING_SIGNS_GUIDE } from '../data/checklistData';

export default function WarningSignsDrawer({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-[#0F2544]/40 backdrop-blur-xs">
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Warning signs and verification guide"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-[#D97706]" />
            <h2 className="font-display text-lg font-bold text-[#0F2544]">
              Warning Signs & Verification Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F2544]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          <section>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#E11D48]">
              5 Common Off-Campus Warning Signs
            </h3>
            <div className="mt-3 space-y-2.5">
              {WARNING_SIGNS_GUIDE.warningSigns.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-3.5"
                >
                  <p className="text-xs font-bold text-[#0F2544] sm:text-sm">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#0D9488]">
                4 Practical Steps to Verify Independently
              </h3>
            </div>
            <div className="mt-3 space-y-2.5">
              {WARNING_SIGNS_GUIDE.verificationSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-teal-200/70 bg-teal-50/40 p-3.5"
                >
                  <p className="text-xs font-bold text-[#0F2544] sm:text-sm">{item.step}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
