import React from 'react';
import { Phone, Plus } from 'lucide-react';
import {
  ScreenHeader,
  primaryBtn,
  primaryText,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
import { useZord } from '../store/ZordContext';
import { formatINR } from '../utils/formatters';

export const RelationshipScreen: React.FC = () => {
  const { darkMode, t, counterparties, orders, activeOrder, goTab, startNewOrder } = useZord();

  const cp = counterparties.find((c) => c.id === activeOrder.counterpartyId) || counterparties[0];
  const cpOrders = orders.filter((o) => o.counterpartyId === cp.id);
  const totalPendingQty = cpOrders.reduce(
    (sum, o) => sum + Math.max(0, o.quantity - o.deliveredQty),
    0
  );

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => goTab('people')}
        backLabel={t.back}
        rightSlot={
          <span className={`text-xs font-bold ${secondaryText(darkMode)}`}>{t.sharedHistory}</span>
        }
      />

      <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-lg bg-[#282D86] text-white font-extrabold text-base flex items-center justify-center shrink-0">
            {cp.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h1 className={`text-xl font-extrabold truncate ${primaryText(darkMode)}`}>{cp.name}</h1>
            <p className={`text-xs truncate ${secondaryText(darkMode)}`}>
              {cp.contactPerson} · {cp.city}
            </p>
            <p className={`text-[11px] flex items-center gap-1 mt-0.5 ${secondaryText(darkMode)}`}>
              <Phone className="w-3 h-3" />
              <span>{cp.phone}</span>
              <span>·</span>
              <span>
                {t.workingTogetherSince} {cp.since}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className={`rounded-lg p-3 border ${subtleSurface(darkMode)}`}>
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>
              {t.yourActiveOrders}
            </p>
            <p className={`text-lg font-extrabold tabular-nums mt-0.5 ${primaryText(darkMode)}`}>
              {cpOrders.length}
            </p>
          </div>
          <div className={`rounded-lg p-3 border ${subtleSurface(darkMode)}`}>
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>
              {t.pendingDelivery}
            </p>
            <p className="text-lg font-extrabold tabular-nums mt-0.5 text-[#A8281A] dark:text-[#E87C6E]">
              {totalPendingQty} {activeOrder.unit}
            </p>
          </div>
        </div>

        <div
          className={`pt-3 border-t space-y-2 text-xs ${
            darkMode ? 'border-[#2A2F3F]' : 'border-[#D9DCE6]'
          }`}
        >
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.previousAcceptedTerms}</span>
            <span className={`font-bold text-right ${primaryText(darkMode)}`}>
              {cp.defaultPaymentTerms}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.standardRate}</span>
            <span className={`font-bold text-right ${primaryText(darkMode)}`}>
              {cp.standardRateNote}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => startNewOrder(cp.id)}
        className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${primaryBtn()}`}
      >
        <Plus className="w-4 h-4 stroke-[2.5]" />
        <span>{t.createAnotherOrder}</span>
      </button>

      <div className={`${surfaceCard(darkMode)} p-4 space-y-3`}>
        <h3 className={`text-sm font-extrabold ${primaryText(darkMode)}`}>
          {t.previousCompletedOrders}
        </h3>
        <div
          className={`divide-y ${
            darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
          }`}
        >
          {cp.completedOrders.map((past) => (
            <div key={past.id} className="py-2.5 flex items-center justify-between text-xs">
              <div>
                <p className={`font-extrabold ${primaryText(darkMode)}`}>
                  {past.quantity} {past.product} · #{past.code}
                </p>
                <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>{past.date}</p>
              </div>
              <span className="font-extrabold tabular-nums text-[#1E6B45] dark:text-emerald-300">
                {formatINR(past.total)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
