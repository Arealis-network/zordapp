import React from 'react';
import { X } from 'lucide-react';
import { primaryBtn, primaryText, secondaryText } from '../ui/Primitives';
import { useZord } from '../../store/ZordContext';

export const RecordPaymentSheet: React.FC = () => {
  const {
    showPaymentSheet,
    setShowPaymentSheet,
    darkMode,
    t,
    paymentInputAmount,
    setPaymentInputAmount,
    handleAddPayment,
  } = useZord();

  if (!showPaymentSheet) return null;

  return (
    <div
      className="absolute inset-0 bg-[#171A2B]/60 z-40 flex items-end justify-center animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full rounded-t-lg p-5 space-y-4 shadow-2xl border-t animate-sheetUp ${
          darkMode ? 'bg-[#161922] border-[#2A2F3F]' : 'bg-white border-[#D9DCE6]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className={`text-base font-extrabold ${primaryText(darkMode)}`}>{t.recordPayment}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setShowPaymentSheet(false)}
            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          >
            <X className={`w-4 h-4 ${secondaryText(darkMode)}`} />
          </button>
        </div>
        <form onSubmit={handleAddPayment} className="space-y-3">
          <div>
            <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
              {t.amountRupees}
            </label>
            <input
              type="number"
              min="1"
              value={paymentInputAmount}
              onChange={(e) => setPaymentInputAmount(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm font-bold tabular-nums focus:outline-none focus:border-[#282D86] ${
                darkMode
                  ? 'bg-[#1E2233] border-[#2E344D] text-white'
                  : 'bg-white border-[#D9DCE6] text-[#171A2B]'
              }`}
            />
          </div>
          <button type="submit" className={`w-full py-3.5 text-sm ${primaryBtn()}`}>
            {t.recordPaymentBtn}
          </button>
        </form>
      </div>
    </div>
  );
};
