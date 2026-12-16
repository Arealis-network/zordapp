import React from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientConfirmScreen: React.FC = () => {
  const { darkMode, t, setScreen, activeOrder, handleRecipientAgree } = useZord();

  return (
    <div className="px-5 pt-4 pb-12 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setScreen('recipient_order')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold text-slate-400">Version {activeOrder.version}</span>
        <div className="w-10" />
      </div>

      <div className="space-y-1.5">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className="text-xs text-slate-500">
          Confirming locks Version {activeOrder.version} as an agreed record between{' '}
          {activeOrder.buyerName} and {activeOrder.counterpartyName}.
        </p>
      </div>

      <div
        className={`rounded-3xl p-5 border space-y-2.5 text-sm ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}
      >
        <div className="flex justify-between">
          <span className="text-slate-500">{t.product}</span>
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {activeOrder.product}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">{t.quantity}</span>
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {activeOrder.quantity} {activeOrder.unit}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">{t.delivery}</span>
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {activeOrder.deliveryDate}
          </span>
        </div>
        <div
          className={`flex justify-between pt-2.5 border-t ${
            darkMode ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.totalAmount}
          </span>
          <span
            className={`font-extrabold ${
              darkMode ? 'text-indigo-400' : 'text-indigo-700'
            }`}
          >
            {formatINR(activeOrder.total)}
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={handleRecipientAgree}
          className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Check className="w-5 h-5" />
          <span>Yes, I agree</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('recipient_propose')}
          className={`w-full py-3.5 px-4 rounded-2xl border font-semibold text-sm transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          Suggest a change
        </button>
      </div>
    </div>
  );
};
