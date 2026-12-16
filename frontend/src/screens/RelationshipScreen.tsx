import React from 'react';
import { ChevronLeft, Plus } from 'lucide-react';
import { useZord } from '../store/ZordContext';
import { formatINR } from '../utils/formatters';

export const RelationshipScreen: React.FC = () => {
  const {
    darkMode,
    t,
    counterparties,
    orders,
    activeOrder,
    goTab,
    startNewOrder,
  } = useZord();

  const cp = counterparties.find((c) => c.id === activeOrder.counterpartyId) || counterparties[0];
  const cpOrders = orders.filter((o) => o.counterpartyId === cp.id);
  const totalPendingQty = cpOrders.reduce(
    (sum, o) => sum + Math.max(0, o.quantity - o.deliveredQty),
    0
  );

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button
          onClick={() => goTab('people')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold text-slate-400">{t.sharedHistory}</span>
        <div className="w-10" />
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white font-extrabold text-lg flex items-center justify-center">
            {cp.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {cp.name}
            </h1>
            <p className="text-xs text-slate-500">
              {cp.contactPerson} · {cp.city}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {t.workingTogetherSince} {cp.since}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
            }`}
          >
            <p className="text-[11px] text-slate-500">{t.yourActiveOrders}</p>
            <p
              className={`text-lg font-extrabold mt-0.5 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {cpOrders.length}
            </p>
          </div>
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
            }`}
          >
            <p className="text-[11px] text-slate-500">{t.pendingDelivery}</p>
            <p
              className={`text-lg font-extrabold mt-0.5 ${
                darkMode ? 'text-amber-400' : 'text-amber-600'
              }`}
            >
              {totalPendingQty} {activeOrder.unit}
            </p>
          </div>
        </div>

        <div
          className={`pt-3 border-t space-y-2 text-xs ${
            darkMode ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <div className="flex justify-between">
            <span className="text-slate-500">{t.previousAcceptedTerms}</span>
            <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
              {cp.defaultPaymentTerms}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">{t.standardRate}</span>
            <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
              {cp.standardRateNote}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => startNewOrder(cp.id)}
        className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        <Plus className="w-5 h-5 stroke-[2.5]" />
        <span>{t.createAnotherOrder}</span>
      </button>

      <div
        className={`rounded-2xl p-4 border space-y-3 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
        }`}
      >
        <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.previousCompletedOrders}
        </h3>
        <div className="space-y-2.5">
          {cp.completedOrders.map((past) => (
            <div
              key={past.id}
              className={`p-3 rounded-xl flex items-center justify-between text-xs ${
                darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
              }`}
            >
              <div>
                <p className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {past.quantity} {past.product} · #{past.code}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">{past.date}</p>
              </div>
              <span className="font-extrabold text-emerald-500">{formatINR(past.total)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
