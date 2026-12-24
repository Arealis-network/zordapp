import React from 'react';
import { Moon, Plus, Sun } from 'lucide-react';
import {
  primaryText,
  secondaryBtn,
  secondaryText,
} from '../components/ui/Primitives';
import { localizeUnit } from '../i18n/localizeData';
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
    startNewOrder,
    openOrderTracking,
    goTab,
  } = useZord();

  const activeOrders = orders.filter((o) => o.status !== 'completed');

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      {/* Top Bar */}
      <header
        className={`pb-3 border-b border-dotted flex items-center justify-between gap-2 ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <span className={`text-[15px] font-bold tracking-tight truncate ${primaryText(darkMode)}`}>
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

      {/* Hero Heading & Primary CTA */}
      <div className="space-y-3.5">
        <h1 className={`text-[28px] leading-[1.18] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.goodMorning}
        </h1>

        <button
          type="button"
          onClick={() => startNewOrder('cp-abc')}
          className="w-full py-4 px-5 rounded-lg bg-[#282D86] hover:bg-[#1F236B] text-white font-bold text-[15px] flex items-center justify-center gap-2 transition active:scale-[0.99]"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>{t.createNewOrder}</span>
        </button>
      </div>

      {/* Your active orders */}
      <section className="space-y-1">
        <div
          className={`pb-1.5 border-b flex items-center justify-between ${
            darkMode ? 'border-[#2A2F3F]' : 'border-[#171A2B]'
          }`}
        >
          <h2 className={`text-[14px] font-extrabold ${primaryText(darkMode)}`}>
            {t.yourActiveOrders}
          </h2>
          <button
            type="button"
            onClick={() => goTab('orders')}
            className={`text-[13px] font-bold underline underline-offset-2 ${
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
                <div className="min-w-0 space-y-1">
                  <p className={`text-[16px] font-extrabold truncate ${primaryText(darkMode)}`}>
                    {order.counterpartyName} · {formatINR(order.total)}
                  </p>
                  <p className={`text-[13px] leading-snug ${secondaryText(darkMode)}`}>
                    {order.deliveredQty}/{order.quantity} {localizeUnit(order.unit, language)} · #
                    {order.code}
                    {balance > 0 ? ` · ${formatINR(balance)} ${t.due}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openOrderTracking(order.id)}
                  className={`px-4 py-2 text-[13px] shrink-0 ${secondaryBtn(darkMode)}`}
                >
                  {t.open}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
