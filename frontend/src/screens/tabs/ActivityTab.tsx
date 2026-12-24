import React from 'react';
import { AlertCircle } from 'lucide-react';
import { primaryText, secondaryBtn, secondaryText } from '../../components/ui/Primitives';
import { localizeActivity, localizeNextAction } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ActivityTab: React.FC = () => {
  const { darkMode, language, t, orders, activities, openOrderTracking } = useZord();

  const waitingOrders = orders.filter(
    (o) => o.status === 'change_proposed' || o.status === 'locked_pending_recipient'
  );

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted space-y-1 ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <h1 className={`text-[24px] leading-tight font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.activityTab}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.activitySubtitle}</p>
      </div>

      {waitingOrders.length > 0 && (
        <section className="space-y-2.5">
          <div
            className={`pb-1.5 border-b flex items-center justify-between ${
              darkMode ? 'border-[#2A2F3F]' : 'border-[#171A2B]'
            }`}
          >
            <h2 className={`text-[13px] font-extrabold ${primaryText(darkMode)}`}>
              {t.waitingForResponse}
            </h2>
            <span className="text-xs font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
              {waitingOrders.length}
            </span>
          </div>

          <div className="space-y-2">
            {waitingOrders.map((order) => (
              <div
                key={order.id}
                className={`rounded-lg p-3.5 border space-y-2.5 ${
                  darkMode ? 'bg-[#161922] border-[#E87C6E]/60' : 'bg-white border-[#A8281A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-extrabold truncate ${primaryText(darkMode)}`}>
                    {order.counterpartyName} · #{order.code}
                  </span>
                  <span className={`text-xs font-extrabold tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                    {formatINR(order.total)}
                  </span>
                </div>
                <p className="text-[11px] font-bold flex items-center gap-1.5 text-[#A8281A] dark:text-[#E87C6E]">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{localizeNextAction(order, language)}</span>
                </p>
                <button
                  type="button"
                  onClick={() => openOrderTracking(order.id)}
                  className={`w-full py-2 text-xs ${secondaryBtn(darkMode)}`}
                >
                  {t.open}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <div
        className={`divide-y ${
          darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
        }`}
      >
        {activities.map((act) => {
          const localized = localizeActivity(act, language);
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => act.orderId && openOrderTracking(act.orderId)}
              className="w-full text-left py-3.5 flex items-start justify-between gap-3 group"
            >
              <div className="min-w-0">
                <p className={`text-xs font-extrabold group-hover:underline ${primaryText(darkMode)}`}>
                  {localized.title}
                </p>
                <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>
                  {localized.subtitle}
                </p>
              </div>
              <span className={`text-[11px] font-semibold shrink-0 ${secondaryText(darkMode)}`}>
                {localized.time}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
