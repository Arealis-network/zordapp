import React from 'react';
import { Plus } from 'lucide-react';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const OrdersTab: React.FC = () => {
  const { darkMode, t, orders, startNewOrder, openOrderTracking } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.ordersTab}
        </h1>
        <button
          onClick={() => startNewOrder('cp-abc')}
          className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold flex items-center gap-1 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" /> {t.newOrder}
        </button>
      </div>
      <div className="space-y-3">
        {orders.map((o) => (
          <button
            key={o.id}
            onClick={() => openOrderTracking(o.id)}
            className={`w-full text-left border rounded-2xl p-4 shadow-2xs transition ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800/80 border-slate-800'
                : 'bg-white hover:bg-slate-50 border-slate-200/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {o.counterpartyName}
              </span>
              <span className={`font-extrabold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {formatINR(o.total)}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {o.quantity} {o.product} · #{o.code}
            </p>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span
                className={`font-semibold ${
                  darkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`}
              >
                {o.statusLabel}
              </span>
              <span className="text-slate-400">
                {o.deliveredQty}/{o.quantity} {t.delivered.toLowerCase()}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
