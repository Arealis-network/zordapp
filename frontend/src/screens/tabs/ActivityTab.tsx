import React from 'react';
import { AlertCircle } from 'lucide-react';
import { primaryText, secondaryText } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ActivityTab: React.FC = () => {
  const { darkMode, t, orders, activities, openOrderTracking } = useZord();

  const waitingOrders = orders.filter(
    (o) => o.status === 'change_proposed' || o.status === 'locked_pending_recipient'
  );

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div className="space-y-1">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.activityTab}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.activitySubtitle}</p>
      </div>

      {waitingOrders.length > 0 && (
        <section className="space-y-2.5">
          <h2
            className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              darkMode ? 'text-amber-300' : 'text-amber-800'
            }`}
          >
            <span>{t.waitingForResponse}</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px]">
              {waitingOrders.length}
            </span>
          </h2>
          <div className="space-y-2">
            {waitingOrders.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left border rounded-2xl p-3.5 transition active:scale-[0.99] ${
                  darkMode
                    ? 'bg-amber-950/25 hover:bg-amber-950/40 border-amber-500/30'
                    : 'bg-amber-50/80 hover:bg-amber-50 border-amber-200/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold truncate ${primaryText(darkMode)}`}>
                    {order.counterpartyName} · #{order.code}
                  </span>
                  <span className={`text-xs font-extrabold tabular-nums shrink-0 ${primaryText(darkMode)}`}>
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
        className={`rounded-2xl border divide-y overflow-hidden ${
          darkMode
            ? 'bg-[#151D2E] border-[#232D42] divide-[#232D42]'
            : 'bg-white border-[#E6E9F2] divide-[#EEF1F7]'
        }`}
      >
        {activities.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => act.orderId && openOrderTracking(act.orderId)}
            className={`w-full text-left p-4 flex items-start justify-between gap-3 transition ${
              darkMode ? 'hover:bg-[#1A2438]' : 'hover:bg-[#F8F9FC]'
            }`}
          >
            <div className="min-w-0">
              <p className={`text-xs font-bold ${primaryText(darkMode)}`}>{act.title}</p>
              <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>{act.subtitle}</p>
            </div>
            <span className={`text-[11px] shrink-0 ${secondaryText(darkMode)}`}>{act.time}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
