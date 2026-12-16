import React from 'react';
import { X } from 'lucide-react';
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
    <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-2xs z-40 flex items-end justify-center animate-fadeIn">
      <div
        className={`w-full rounded-t-3xl p-5 space-y-4 shadow-2xl border-t ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.logDelivery}
          </h3>
          <button
            onClick={() => setShowDeliverySheet(false)}
            className="p-1.5 rounded-full hover:bg-slate-800/40"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <form onSubmit={handleAddDelivery} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">
              {t.quantity} ({activeOrder.unit})
            </label>
            <input
              type="number"
              min="1"
              value={deliveryInputQty}
              onChange={(e) => setDeliveryInputQty(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-bold ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">
              Note / challan ref
            </label>
            <input
              type="text"
              value={deliveryInputNote}
              onChange={(e) => setDeliveryInputNote(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-md"
          >
            Save delivery update
          </button>
        </form>
      </div>
    </div>
  );
};
