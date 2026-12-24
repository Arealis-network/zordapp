import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  Moon,
  Plus,
  Send,
  Sun,
} from 'lucide-react';
import { ZordLogo } from '../components/common/ZordLogo';
import {
  ProgressBar,
  StatusBadge,
  primaryText,
  secondaryText,
  surfaceCard,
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
    <div className="px-5 pt-4 pb-28 space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <header className="flex items-center justify-between gap-2">
        <ZordLogo dark={darkMode} />

        <div className="flex items-center gap-1.5">
          <div
            className={`inline-flex items-center rounded-full p-0.5 border ${
              darkMode
                ? 'bg-[#151D2E] border-[#232D42] text-[#94A3B8]'
                : 'bg-white border-[#E6E9F2] text-[#718096]'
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
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                  language === lang.code
                    ? 'bg-[#5B5CE2] text-white'
                    : darkMode
                    ? 'text-[#94A3B8] hover:text-white'
                    : 'text-[#718096] hover:text-[#172033]'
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
                ? 'bg-[#151D2E] border-[#232D42] text-amber-300 hover:bg-[#1C263B]'
                : 'bg-white border-[#E6E9F2] text-[#172033] hover:bg-[#F8F9FC]'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Welcome & Primary Action */}
      <section className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div className="space-y-1">
          <p
            className={`text-[11px] font-bold uppercase tracking-wider ${
              darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
            }`}
          >
            Rahul Enterprises
          </p>
          <h1 className={`text-[21px] leading-snug font-bold tracking-tight ${primaryText(darkMode)}`}>
            {t.goodMorning}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => startNewOrder('cp-abc')}
          className="w-full py-3.5 px-5 rounded-xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-[15px] shadow-sm shadow-[#5B5CE2]/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Plus className="w-5 h-5 stroke-[2.4]" />
          <span>{t.createNewOrder}</span>
        </button>
      </section>

      {/* 1. Waiting for your response */}
      {needsYourResponse.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <h2
              className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
                darkMode ? 'text-amber-300' : 'text-amber-800'
              }`}
            >
              <span>{t.waitingForResponse}</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 text-[11px] font-bold">
                {needsYourResponse.length}
              </span>
            </h2>
          </div>

          <div className="space-y-2.5">
            {needsYourResponse.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left rounded-2xl p-4 border transition active:scale-[0.99] ${
                  darkMode
                    ? 'bg-amber-950/25 hover:bg-amber-950/40 border-amber-500/30'
                    : 'bg-amber-50/75 hover:bg-amber-50 border-amber-200/90'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`text-sm font-bold truncate ${primaryText(darkMode)}`}>
                      {order.counterpartyName}
                    </p>
                    <p className={`text-xs mt-0.5 truncate ${secondaryText(darkMode)}`}>
                      {order.quantity} {order.product} · #{order.code}
                    </p>
                  </div>
                  <span className={`text-sm font-extrabold tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                    {formatINR(order.total)}
                  </span>
                </div>

                <div className="mt-3 pt-2.5 border-t border-amber-500/15 flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold flex items-center gap-1.5 min-w-0 ${
                      darkMode ? 'text-amber-300' : 'text-amber-900'
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="truncate">{order.nextActionText}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-500 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 2. Waiting for the other party */}
      {waitingOnOtherParty.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <h2 className={`text-xs font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
              {t.waitingForOtherParty}
            </h2>
          </div>

          <div className="space-y-2.5">
            {waitingOnOtherParty.map((order) => (
              <button
                key={order.id}
                type="button"
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left p-4 ${surfaceCard(darkMode, true)}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`text-sm font-bold truncate ${primaryText(darkMode)}`}>
                      {order.counterpartyName}
                    </p>
                    <p className={`text-xs mt-0.5 truncate ${secondaryText(darkMode)}`}>
                      {order.quantity} {order.product} · #{order.code}
                    </p>
                  </div>
                  <span className={`text-sm font-extrabold tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                    {formatINR(order.total)}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <StatusBadge status={order.status} label={order.statusLabel} darkMode={darkMode} />
                  <span
                    className={`text-xs font-semibold flex items-center gap-1 ${
                      darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
                    }`}
                  >
                    <Send className="w-3 h-3" />
                    <span>{t.open}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* 3. Active orders */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <h2 className={`text-xs font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            {t.yourActiveOrders}
          </h2>
          <button
            type="button"
            onClick={() => goTab('orders')}
            className={`text-xs font-semibold flex items-center gap-0.5 ${
              darkMode ? 'text-[#8B8CF8] hover:text-white' : 'text-[#5B5CE2] hover:text-[#4B4CD4]'
            }`}
          >
            <span>{t.seeAll}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {activeOrders.map((order) => {
            const pct =
              order.quantity > 0
                ? Math.min(100, Math.round((order.deliveredQty / order.quantity) * 100))
                : 0;
            const balance = Math.max(0, order.total - order.paidAmount);

            return (
              <button
                key={order.id}
                type="button"
                onClick={() => openOrderTracking(order.id)}
                className={`w-full text-left p-4 space-y-3 ${surfaceCard(darkMode, true)}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`text-sm font-bold truncate ${primaryText(darkMode)}`}>
                      {order.counterpartyName}
                    </p>
                    <p className={`text-xs mt-0.5 truncate ${secondaryText(darkMode)}`}>
                      {order.quantity} {order.product} · #{order.code}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-sm font-extrabold tabular-nums ${primaryText(darkMode)}`}>
                      {formatINR(order.total)}
                    </p>
                    {balance > 0 && (
                      <p className={`text-[11px] tabular-nums ${secondaryText(darkMode)}`}>
                        {formatINR(balance)} {t.due}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <ProgressBar percent={pct} darkMode={darkMode} />
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge status={order.status} label={order.statusLabel} darkMode={darkMode} />
                    <span className={`text-[11px] font-medium tabular-nums ${secondaryText(darkMode)}`}>
                      {order.deliveredQty}/{order.quantity} {order.unit}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Recent activity */}
      {recentActivities.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <h2 className={`text-xs font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
              {t.recentActivity}
            </h2>
            <button
              type="button"
              onClick={() => goTab('activity')}
              className={`text-xs font-semibold flex items-center gap-0.5 ${
                darkMode ? 'text-[#8B8CF8] hover:text-white' : 'text-[#5B5CE2] hover:text-[#4B4CD4]'
              }`}
            >
              <span>{t.viewLog}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            className={`rounded-2xl border divide-y overflow-hidden ${
              darkMode
                ? 'bg-[#151D2E] border-[#232D42] divide-[#232D42]'
                : 'bg-white border-[#E6E9F2] divide-[#EEF1F7]'
            }`}
          >
            {recentActivities.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => (act.orderId ? openOrderTracking(act.orderId) : goTab('activity'))}
                className={`w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition ${
                  darkMode ? 'hover:bg-[#1A2438]' : 'hover:bg-[#F8F9FC]'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Clock className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${secondaryText(darkMode)}`} />
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${primaryText(darkMode)}`}>
                      {act.title}
                    </p>
                    <p className={`text-[11px] truncate mt-0.5 ${secondaryText(darkMode)}`}>
                      {act.subtitle}
                    </p>
                  </div>
                </div>
                <span className={`text-[11px] shrink-0 ${secondaryText(darkMode)}`}>{act.time}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
