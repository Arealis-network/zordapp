import React from 'react';
import { FileText } from 'lucide-react';
import { EXTRACTION_STEPS } from '../../data/mockData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ExtractionOverlay: React.FC = () => {
  const { isExtracting, extractionStepIndex, darkMode, draftOrder } = useZord();

  if (!isExtracting) return null;

  return (
    <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm z-40 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
      <div
        className={`rounded-3xl p-5 w-full max-w-[330px] shadow-2xl space-y-4 border relative overflow-hidden ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
        }`}
      >
        {/* Animated Document Card with Laser Scan + Genie Suction */}
        <div
          className={`relative mx-auto w-44 rounded-2xl p-3 border text-left overflow-hidden transition-all ${
            extractionStepIndex >= 3 ? 'animate-genieSuction' : ''
          } ${
            darkMode
              ? 'bg-slate-800/90 border-indigo-500/40'
              : 'bg-indigo-50/70 border-indigo-200'
          }`}
        >
          <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_12px_#6366f1] animate-scanBeam" />
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
            <span
              className={`text-[11px] font-bold truncate ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {draftOrder.sourcePreviewTitle || 'Quick Order Note'}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-indigo-400/30 w-5/6" />
            <div className="h-2 rounded-full bg-indigo-400/25 w-2/3" />
            <div className="h-2 rounded-full bg-indigo-400/20 w-3/4" />
          </div>
        </div>

        {/* Live Extracted Field Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[54px]">
          {extractionStepIndex >= 0 && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold animate-pillPop ${
                darkMode
                  ? 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                  : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
              }`}
            >
              {draftOrder.counterpartyName}
            </span>
          )}
          {extractionStepIndex >= 1 && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold animate-pillPop ${
                darkMode
                  ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-800/60'
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
              }`}
            >
              {draftOrder.quantity} {draftOrder.product}
            </span>
          )}
          {extractionStepIndex >= 2 && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold animate-pillPop ${
                darkMode
                  ? 'bg-amber-950/70 text-amber-300 border border-amber-800/60'
                  : 'bg-amber-50 text-amber-800 border border-amber-200/70'
              }`}
            >
              {formatINR(draftOrder.rate)} · {draftOrder.deliveryDate}
            </span>
          )}
        </div>

        <div className="space-y-1">
          <p className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {EXTRACTION_STEPS[extractionStepIndex]}
          </p>
          <div
            className={`w-full h-1.5 rounded-full overflow-hidden ${
              darkMode ? 'bg-slate-800' : 'bg-slate-100'
            }`}
          >
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${((extractionStepIndex + 1) / EXTRACTION_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
