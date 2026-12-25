import React from 'react';
import { AlertCircle, Bell, Check, Send } from 'lucide-react';
import { primaryBtn, primaryText, secondaryBtn, secondaryText } from '../../components/ui/Primitives';
import { localizeActivity, localizeNextAction, localizeUnit } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const ActivityTab: React.FC = () => {
  const {
    darkMode,
    language,
    t,
    orders,
    activities,
    reminders,
    toggleReminderDone,
    sendReminderInApp,
    openOrderTracking,
  } = useZord();

  const pendingReminders = reminders.filter((r) => r.status === 'pending');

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

      {pendingReminders.length > 0 && (
        <section className="space-y-2.5">
          <div
            className={`pb-1.5 border-b flex items-center justify-between ${
              darkMode ? 'border-[#2A2F3F]' : 'border-[#171A2B]'
            }`}
          >
            <h2 className={`text-[13px] font-extrabold flex items-center gap-1.5 ${primaryText(darkMode)}`}>
              <Bell className="w-3.5 h-3.5 text-[#282D86] dark:text-[#9BA1F7]" />
              <span>{t.remindersTitle}</span>
            </h2>
            <span className="text-xs font-extrabold text-[#282D86] dark:text-[#9BA1F7]">
              {pendingReminders.length}
            </span>
          </div>

          <div className="space-y-2">
            {pendingReminders.map((rem) => {
              const summary =
                rem.type === 'payment_receive'
                  ? `${t.toReceive}: ${formatINR(rem.amount || 0)}`
                  : rem.type === 'payment_pay'
                  ? `${t.toPay}: ${formatINR(rem.amount || 0)}`
                  : `${t.supplierDelivery}: ${rem.remainingQty ?? 0} ${localizeUnit(
                      rem.unit || 'bags',
                      language
                    )}`;
              return (
                <div
                  key={rem.id}
                  className={`rounded-lg p-3.5 border space-y-2 ${
                    darkMode ? 'bg-[#1E2233] border-[#2E344D]' : 'bg-[#ECEEFF] border-[#DCE0F9]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => openOrderTracking(rem.orderId)}
                      className="text-left min-w-0"
                    >
                      <p className={`text-xs font-extrabold truncate ${primaryText(darkMode)}`}>
                        {rem.counterpartyName} · #{rem.orderCode}
                      </p>
                      <p className={`text-xs font-bold mt-0.5 ${primaryText(darkMode)}`}>
                        {summary} · {rem.dueDate}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleReminderDone(rem.id, rem.orderId)}
                      className={`px-2.5 py-1 text-[11px] shrink-0 ${secondaryBtn(darkMode)}`}
                    >
                      {t.markDone}
                    </button>
                  </div>
                  {rem.sentInApp ? (
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E6B45] dark:text-emerald-300">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.reminderSentLabel}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => sendReminderInApp(rem)}
                        className={`text-[11px] font-bold underline ${
                          darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
                        }`}
                      >
                        {t.sendReminderInApp}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => sendReminderInApp(rem)}
                      className={`w-full py-2 text-xs flex items-center justify-center gap-1.5 ${primaryBtn()}`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.sendReminderInApp}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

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
