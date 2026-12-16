import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ActivityTab: React.FC = () => {
  const { darkMode, t, orders, activities, openOrderTracking } = useZord();

  const waitingOrders = orders.filter(
    (o) => o.status === 'change_proposed' || o.status === 'locked_pending_recipient'
  );

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.activityTab}
        </h1>
        <p className="text-xs text-slate-500">{t.activitySubtitle}</p>
      </div>

      {waitingOrders.length > 0 && (
        <section className="space-y-2.5">
          <h2
            className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              darkMode ? 'text-amber-300' : 'text-amber-800'
            }`}
          >
            <span>{t.waitingForResponse}</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px]">
              {waitingOrders.length}
            </span>
          </h2>
          <div className="space-y-2">
            {waitingOrders.map((order) => (
              <button
                key={order.id}
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left border rounded-2xl p-3.5 transition active:scale-[0.99] ${
                  darkMode
                    ? 'bg-amber-950/35 hover:bg-amber-950/50 border-amber-800/60'
                    : 'bg-amber-50/80 hover:bg-amber-50 border-amber-200/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {order.counterpartyName} · #{order.code}
                  </span>
                  <span
                    className={`text-xs font-extrabold ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {formatINR(order.total)}
                  </span>
                </div>
                <p
                  className={`text-[11px] font-semibold mt-1 flex items-center gap-1.5 ${
                    darkMode ? 'text-amber-300' : 'text-amber-800'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>{order.nextActionText}</span>
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      <div
        className={`rounded-2xl border divide-y ${
          darkMode
            ? 'bg-slate-900 border-slate-800 divide-slate-800'
            : 'bg-white border-slate-200/80 divide-slate-100'
        }`}
      >
        {activities.map((act) => (
          <button
            key={act.id}
            onClick={() => act.orderId && openOrderTracking(act.orderId)}
            className={`w-full text-left p-4 flex items-start justify-between gap-3 transition ${
              darkMode ? 'hover:bg-slate-800/70' : 'hover:bg-slate-50'
            }`}
          >
            <div>
              <p className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {act.title}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">{act.subtitle}</p>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0">{act.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
