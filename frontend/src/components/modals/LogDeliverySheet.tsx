import React from 'react';
import { X } from 'lucide-react';
import { primaryText, secondaryText } from '../ui/Primitives';
import { useZord } from '../../store/ZordContext';

export const LogDeliverySheet: React.FC = () => {
  const {
    showDeliverySheet,
    setShowDeliverySheet,
    darkMode,
    t,
    activeOrder,
    deliveryInputQty,
    setDeliveryInputQty,
    deliveryInputNote,
    setDeliveryInputNote,
    handleAddDelivery,
  } = useZord();

  if (!showDeliverySheet) return null;

  return (
    <div
      className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-40 flex items-end justify-center animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full rounded-t-3xl p-5 space-y-4 shadow-2xl border-t animate-sheetUp ${
          darkMode ? 'bg-[#151D2E] border-[#232D42]' : 'bg-white border-[#E6E9F2]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className={`text-base font-bold ${primaryText(darkMode)}`}>{t.logDelivery}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setShowDeliverySheet(false)}
            className={`p-1.5 rounded-full transition ${
              darkMode ? 'hover:bg-[#1C263B]' : 'hover:bg-[#F8F9FC]'
            }`}
          >
            <X className={`w-4 h-4 ${secondaryText(darkMode)}`} />
          </button>
        </div>
        <form onSubmit={handleAddDelivery} className="space-y-3">
          <div>
            <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
              {t.quantity} ({activeOrder.unit})
            </label>
            <input
              type="number"
              min="1"
              value={deliveryInputQty}
              onChange={(e) => setDeliveryInputQty(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold tabular-nums focus:outline-none focus:border-[#5B5CE2] ${
                darkMode
                  ? 'bg-[#1C263B] border-[#27334D] text-white'
                  : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
              }`}
            />
          </div>
          <div>
            <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
              Note / challan ref
            </label>
            <input
              type="text"
              value={deliveryInputNote}
              onChange={(e) => setDeliveryInputNote(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-[#5B5CE2] ${
                darkMode
                  ? 'bg-[#1C263B] border-[#27334D] text-white'
                  : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
              }`}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-sm shadow-sm transition active:scale-[0.98]"
          >
            Save delivery update
          </button>
        </form>
      </div>
    </div>
  );
};
