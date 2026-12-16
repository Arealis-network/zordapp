import React from 'react';
import { ChevronRight, Moon, Plus, Smartphone, Sun } from 'lucide-react';
import { ZordLogo } from '../components/common/ZordLogo';
import { useZord } from '../store/ZordContext';
import { Language } from '../types/zord';
import { formatINR } from '../utils/formatters';

export const HomeScreen: React.FC = () => {
  const {
    orders,
    darkMode,
    setDarkMode,
    language,
    setLanguage,
    t,
    launchRecipientView,
    startNewOrder,
    goTab,
    openOrderTracking,
  } = useZord();

  const activeOrdersList = orders.filter((o) => o.status !== 'completed');

  return (
    <div className="px-5 pt-4 pb-28 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between gap-2">
        <ZordLogo dark={darkMode} />

        <div className="flex items-center gap-1.5">
          <div
            className={`inline-flex items-center rounded-full p-0.5 border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-300'
                : 'bg-white border-slate-200 text-slate-600'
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
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition ${
                  language === lang.code
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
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
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition active:scale-95 ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-amber-300 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => launchRecipientView('ord-101')}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition active:scale-[0.98] ${
              darkMode
                ? 'bg-indigo-950/80 text-indigo-300 border-indigo-800/70 hover:bg-indigo-900'
                : 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>{t.recipientView}</span>
          </button>
        </div>
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-sm space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
        }`}
      >
        <div className="space-y-1">
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-indigo-400' : 'text-indigo-600'
            }`}
          >
            Rahul Enterprises
          </p>
          <h1
            className={`text-[22px] leading-snug font-bold ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {t.goodMorning}
          </h1>
        </div>

        <button
          onClick={() => startNewOrder('cp-abc')}
          className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>{t.createNewOrder}</span>
        </button>
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className={`text-sm font-bold ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            {t.yourActiveOrders}
          </h2>
          <button
            onClick={() => goTab('orders')}
            className={`text-xs font-semibold ${
              darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-700'
            }`}
          >
            {t.seeAll} ({orders.length})
          </button>
        </div>

        <div className="space-y-3">
          {activeOrdersList.map((order) => {
            const outstanding = Math.max(0, order.total - order.paidAmount);
            return (
              <button
                key={order.id}
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left border rounded-2xl p-4 shadow-xs transition active:scale-[0.99] ${
                  darkMode
                    ? 'bg-slate-900 hover:bg-slate-800/80 border-slate-800'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200/80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3
                        className={`font-bold text-[15px] ${
                          darkMode ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {order.counterpartyName}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        v{order.version}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {order.quantity} {order.product} · {t.delivery} {order.deliveryDate}
                    </p>
                  </div>

                  <div className="text-right">
                    <p
                      className={`font-bold text-[15px] ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {formatINR(order.total)}
                    </p>
                    {outstanding > 0 && order.deliveredQty > 0 && (
                      <p className="text-[11px] font-semibold text-amber-500">
                        {formatINR(outstanding)} {t.due}
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className={`mt-3 pt-3 border-t flex items-center justify-between gap-2 ${
                    darkMode ? 'border-slate-800' : 'border-slate-100'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'change_proposed'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200/70'
                        : order.status === 'in_delivery'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        order.status === 'change_proposed'
                          ? 'bg-amber-500'
                          : order.status === 'in_delivery'
                          ? 'bg-indigo-600'
                          : 'bg-emerald-500'
                      }`}
                    />
                    {order.statusLabel}
                  </span>

                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                    {t.open} <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
