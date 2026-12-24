import React from 'react';
import { Moon, Plus, Sun } from 'lucide-react';
import {
  primaryText,
  secondaryBtn,
  secondaryText,
} from '../components/ui/Primitives';
import { useZord } from '../store/ZordContext';
import { Language } from '../types/zord';
import { formatINR } from '../utils/formatters';

export const HomeScreen: React.FC = () => {
  const {
    darkMode,
    setDarkMode,
    language,
    setLanguage,
    t,
    orders,
    activities,
    startNewOrder,
    openOrderTracking,
    goTab,
  } = useZord();

  const needsYourResponse = orders.filter((o) => o.status === 'change_proposed');
  const waitingOnOtherParty = orders.filter((o) => o.status === 'locked_pending_recipient');
  const activeOrders = orders.filter(
    (o) =>
      o.status !== 'change_proposed' &&
      o.status !== 'locked_pending_recipient' &&
      o.status !== 'completed'
  );
  const recentActivities = activities.slice(0, 3);

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      {/* Top Bar */}
      <header
        className={`pb-3 border-b border-dotted flex items-center justify-between gap-2 ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <span className={`text-[13px] font-bold tracking-tight truncate ${primaryText(darkMode)}`}>
          Rahul Enterprises
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className={`inline-flex items-center rounded-md p-0.5 border ${
              darkMode
                ? 'bg-[#161922] border-[#2A2F3F] text-[#9DA3B8]'
                : 'bg-white border-[#D9DCE6] text-[#5B6073]'
            }`}
            role="group"
            aria-label="Language switcher"
          >
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिं' },
                { code: 'mr', label: 'म' },
              ] as { code: Language; label: string }[]
            ).map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-0.5 rounded-sm text-[11px] font-bold transition ${
                  language === lang.code
                    ? 'bg-[#282D86] text-white'
                    : darkMode
                    ? 'text-[#9DA3B8] hover:text-white'
                    : 'text-[#5B6073] hover:text-[#171A2B]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle dark mode"
            className={`w-7 h-7 rounded-md flex items-center justify-center border transition ${
              darkMode
                ? 'bg-[#161922] border-[#2A2F3F] text-amber-300 hover:bg-[#1E2233]'
                : 'bg-white border-[#D9DCE6] text-[#171A2B] hover:bg-[#ECEEFF]/50'
            }`}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Hero Heading */}
      <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
        {t.goodMorning}
      </h1>

      {/* 1. Waiting for your response (Brick-red alert card matching reference) */}
      {needsYourResponse.length > 0 && (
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
              {needsYourResponse.length}
            </span>
          </div>

          <div className="space-y-2.5">
            {needsYourResponse.map((order) => (
              <div
                key={order.id}
                className={`rounded-lg p-4 border space-y-3 ${
                  darkMode
                    ? 'bg-[#161922] border-[#E87C6E]/60'
                    : 'bg-white border-[#A8281A]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className={`text-[15px] font-extrabold leading-snug ${primaryText(darkMode)}`}>
                      {order.counterpartyName} · {order.quantity} {order.product}
                    </p>
                    <span className={`text-sm font-extrabold tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                      {formatINR(order.total)}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#A8281A] dark:text-[#E87C6E] leading-snug">
                    {order.nextActionText}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openOrderTracking(order.id)}
                  className={`w-full py-2.5 px-4 text-xs ${secondaryBtn(darkMode)}`}
                >
                  {t.open} #{order.code}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 2. Waiting for the other party (Royal indigo featured card matching reference) */}
      {waitingOnOtherParty.length > 0 && (
        <section className="space-y-2.5">
          <div
            className={`pb-1.5 border-b ${
              darkMode ? 'border-[#2A2F3F]' : 'border-[#171A2B]'
            }`}
          >
            <h2 className={`text-[13px] font-extrabold ${primaryText(darkMode)}`}>
              {t.waitingForOtherParty}
            </h2>
          </div>

          <div className="space-y-2.5">
            {waitingOnOtherParty.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => openOrderTracking(order.id)}
                className="w-full text-left rounded-lg p-4 bg-[#282D86] hover:bg-[#1F236B] text-white space-y-1.5 transition active:scale-[0.99]"
              >
                <p className="text-[11px] font-semibold text-white/80">
                  {order.statusLabel} · #{order.code}
                </p>
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[16px] font-extrabold leading-snug truncate">
                    {order.counterpartyName}, {order.quantity} {order.unit}
                  </p>
                  <span className="text-sm font-extrabold tabular-nums shrink-0">
                    {formatINR(order.total)}
                  </span>
                </div>
                <p className="text-xs font-bold underline underline-offset-2 pt-0.5">
                  {t.open}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 3. Your active orders (Clean ledger rows with outlined action buttons) */}
      <section className="space-y-1">
        <div
          className={`pb-1.5 border-b flex items-center justify-between ${
            darkMode ? 'border-[#2A2F3F]' : 'border-[#171A2B]'
          }`}
        >
          <h2 className={`text-[13px] font-extrabold ${primaryText(darkMode)}`}>
            {t.yourActiveOrders}
          </h2>
          <button
            type="button"
            onClick={() => goTab('orders')}
            className={`text-xs font-bold underline underline-offset-2 ${
              darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
            }`}
          >
            {t.seeAll}
          </button>
        </div>

        <div
          className={`divide-y ${
            darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
          }`}
        >
          {activeOrders.map((order) => {
            const balance = Math.max(0, order.total - order.paidAmount);
            return (
              <div
                key={order.id}
                className="py-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className={`text-[15px] font-extrabold truncate ${primaryText(darkMode)}`}>
                    {order.counterpartyName} · {formatINR(order.total)}
                  </p>
                  <p className={`text-xs leading-snug ${secondaryText(darkMode)}`}>
                    {order.deliveredQty}/{order.quantity} {order.unit} · #{order.code}
                    {balance > 0 ? ` · ${formatINR(balance)} ${t.due}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openOrderTracking(order.id)}
                  className={`px-4 py-2 text-xs shrink-0 ${secondaryBtn(darkMode)}`}
                >
                  {t.open}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Recent activity (Lavender summary block matching reference) */}
      {recentActivities.length > 0 && (
        <section
          className={`rounded-lg p-4 space-y-2.5 ${
            darkMode ? 'bg-[#1E2233]' : 'bg-[#ECEEFF]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className={`text-[14px] font-extrabold ${primaryText(darkMode)}`}>
              {t.recentActivity}
            </h2>
            <button
              type="button"
              onClick={() => goTab('activity')}
              className={`text-xs font-bold underline underline-offset-2 ${
                darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
              }`}
            >
              {t.viewLog}
            </button>
          </div>

          <div className="space-y-2">
            {recentActivities.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => (act.orderId ? openOrderTracking(act.orderId) : goTab('activity'))}
                className="w-full text-left flex items-baseline justify-between gap-2 group"
              >
                <span className={`text-xs font-semibold truncate group-hover:underline ${primaryText(darkMode)}`}>
                  {act.title}
                </span>
                <span className={`text-[11px] font-semibold shrink-0 tabular-nums ${secondaryText(darkMode)}`}>
                  {act.time}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Primary Action Footer */}
      <div className="pt-1">
        <button
          type="button"
          onClick={() => startNewOrder('cp-abc')}
          className="w-full py-3.5 px-5 rounded-lg bg-[#141726] hover:bg-[#1E2235] text-white font-bold text-[14px] flex items-center justify-center gap-2 transition active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{t.createNewOrder}</span>
        </button>
      </div>
    </div>
  );
};
