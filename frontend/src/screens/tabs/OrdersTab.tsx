import React from 'react';
import { Plus } from 'lucide-react';
import {
  ProgressBar,
  StatusBadge,
  getLocalizedStatusLabel,
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
} from '../../components/ui/Primitives';
import { localizeProduct } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const OrdersTab: React.FC = () => {
  const { darkMode, language, t, orders, startNewOrder, openOrderTracking } = useZord();

  return (
    <div className="px-5 pt-4 pb-10 space-y-4 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted flex items-center justify-between gap-2 ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <h1 className={`text-[24px] leading-tight font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.ordersTab}
        </h1>
        <button
          type="button"
          onClick={() => startNewOrder('cp-abc')}
          className={`px-3.5 py-2 text-xs flex items-center gap-1 ${primaryBtn()}`}
        >
          <Plus className="w-3.5 h-3.5" /> {t.newOrder}
        </button>
      </div>

      <div
        className={`divide-y ${
          darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
        }`}
      >
        {orders.map((o) => {
          const pct =
            o.quantity > 0 ? Math.min(100, Math.round((o.deliveredQty / o.quantity) * 100)) : 0;
          return (
            <div key={o.id} className="py-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className={`font-extrabold text-[15px] block truncate ${primaryText(darkMode)}`}>
                    {o.counterpartyName}
                  </span>
                  <p className={`text-xs mt-0.5 truncate ${secondaryText(darkMode)}`}>
                    {o.quantity} {localizeProduct(o.product, language)} · #{o.code}
                  </p>
                </div>
                <span className={`font-extrabold text-sm tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                  {formatINR(o.total)}
                </span>
              </div>

              <ProgressBar percent={pct} darkMode={darkMode} />

              <div className="flex items-center justify-between gap-2">
                <StatusBadge
                  status={o.status}
                  label={getLocalizedStatusLabel(o.status, t)}
                  darkMode={darkMode}
                />
                <button
                  type="button"
                  onClick={() => openOrderTracking(o.id)}
                  className={`px-3.5 py-1.5 text-xs shrink-0 ${secondaryBtn(darkMode)}`}
                >
                  {t.open}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
