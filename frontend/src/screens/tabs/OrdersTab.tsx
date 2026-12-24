import React from 'react';
import { Plus } from 'lucide-react';
import {
  ProgressBar,
  StatusBadge,
  primaryText,
  secondaryText,
  surfaceCard,
} from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const OrdersTab: React.FC = () => {
  const { darkMode, t, orders, startNewOrder, openOrderTracking } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-4 animate-fadeIn">
      <div className="flex items-center justify-between gap-2">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.ordersTab}
        </h1>
        <button
          type="button"
          onClick={() => startNewOrder('cp-abc')}
          className="px-3.5 py-2 rounded-xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white text-xs font-bold flex items-center gap-1 shadow-xs transition active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" /> {t.newOrder}
        </button>
      </div>

      <div className="space-y-3">
        {orders.map((o) => {
          const pct =
            o.quantity > 0 ? Math.min(100, Math.round((o.deliveredQty / o.quantity) * 100)) : 0;
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => openOrderTracking(o.id)}
              className={`w-full text-left p-4 space-y-3 ${surfaceCard(darkMode, true)}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className={`font-bold text-sm block truncate ${primaryText(darkMode)}`}>
                    {o.counterpartyName}
                  </span>
                  <p className={`text-xs mt-0.5 truncate ${secondaryText(darkMode)}`}>
                    {o.quantity} {o.product} · #{o.code}
                  </p>
                </div>
                <span className={`font-extrabold text-sm tabular-nums shrink-0 ${primaryText(darkMode)}`}>
                  {formatINR(o.total)}
                </span>
              </div>

              <div className="space-y-1.5">
                <ProgressBar percent={pct} darkMode={darkMode} />
                <div className="flex items-center justify-between gap-2 text-xs">
                  <StatusBadge status={o.status} label={o.statusLabel} darkMode={darkMode} />
                  <span className={`text-[11px] tabular-nums ${secondaryText(darkMode)}`}>
                    {o.deliveredQty}/{o.quantity} {t.delivered.toLowerCase()}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
