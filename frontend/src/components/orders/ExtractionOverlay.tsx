import React from 'react';
import { FileText } from 'lucide-react';
import { EXTRACTION_STEPS } from '../../data/mockData';
import { localizeExtractionStep } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ExtractionOverlay: React.FC = () => {
  const { isExtracting, extractionStepIndex, darkMode, language, draftOrder } = useZord();

  if (!isExtracting) return null;

  return (
    <div className="absolute inset-0 bg-[#171A2B]/75 backdrop-blur-xs z-40 flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
      <div
        className={`rounded-lg p-5 w-full max-w-[330px] shadow-2xl space-y-4 border relative overflow-hidden ${
          darkMode ? 'bg-[#161922] border-[#2A2F3F]' : 'bg-white border-[#D9DCE6]'
        }`}
      >
        {/* Animated Document Card with Laser Scan + Genie Suction */}
        <div
          className={`relative mx-auto w-44 rounded-lg p-3 border text-left overflow-hidden transition-all ${
            extractionStepIndex >= 3 ? 'animate-genieSuction' : ''
          } ${
            darkMode
              ? 'bg-[#1E2233] border-[#282D86]/60'
              : 'bg-[#ECEEFF] border-[#282D86]/30'
          }`}
        >
          <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#282D86] to-transparent shadow-[0_0_12px_#282D86] animate-scanBeam" />
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-md bg-[#282D86] text-white flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
            <span
              className={`text-[11px] font-bold truncate ${
                darkMode ? 'text-white' : 'text-[#171A2B]'
              }`}
            >
              {draftOrder.sourcePreviewTitle || 'Quick Order Note'}
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-[#282D86]/30 w-5/6" />
            <div className="h-2 rounded-full bg-[#282D86]/25 w-2/3" />
            <div className="h-2 rounded-full bg-[#282D86]/20 w-3/4" />
          </div>
        </div>

        {/* Live Extracted Field Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-[54px]">
          {extractionStepIndex >= 0 && (
            <span
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold animate-pillPop border ${
                darkMode
                  ? 'bg-[#282D86]/30 text-[#9BA1F7] border-[#7880E8]/40'
                  : 'bg-[#ECEEFF] text-[#282D86] border-[#282D86]/25'
              }`}
            >
              {draftOrder.counterpartyName}
            </span>
          )}
          {extractionStepIndex >= 1 && (
            <span
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold animate-pillPop border ${
                darkMode
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
                  : 'bg-[#EEF7F2] text-[#1E6B45] border-[#1E6B45]/25'
              }`}
            >
              {draftOrder.quantity} {draftOrder.product}
            </span>
          )}
          {extractionStepIndex >= 2 && (
            <span
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold animate-pillPop border ${
                darkMode
                  ? 'bg-[#E87C6E]/15 text-[#E87C6E] border-[#E87C6E]/25'
                  : 'bg-[#FDF2F0] text-[#A8281A] border-[#A8281A]/25'
              }`}
            >
              {formatINR(draftOrder.rate)} · {draftOrder.deliveryDate}
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <p className={`text-sm font-extrabold ${darkMode ? 'text-white' : 'text-[#171A2B]'}`}>
            {localizeExtractionStep(extractionStepIndex, language)}
          </p>
          <div
            className={`w-full h-1.5 rounded-full overflow-hidden ${
              darkMode ? 'bg-[#262B3D]' : 'bg-[#ECEEFF]'
            }`}
          >
            <div
              className="h-full bg-[#282D86] rounded-full transition-all duration-300"
              style={{ width: `${((extractionStepIndex + 1) / EXTRACTION_STEPS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
