import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import {
  ScreenHeader,
  primaryText,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientProposeScreen: React.FC = () => {
  const {
    darkMode,
    t,
    setScreen,
    activeOrder,
    proposedQty,
    setProposedQty,
    proposalReason,
    setProposalReason,
    handleSubmitProposal,
  } = useZord();

  const [justSent, setJustSent] = useState(false);
  const cleanQty = Math.max(1, Number(proposedQty) || 0);
  const previewTotal = cleanQty * activeOrder.rate;
  const qtyDiff = cleanQty - activeOrder.quantity;
  const totalDiff = previewTotal - activeOrder.total;

  useEffect(() => {
    if (!justSent) return;
    const timer = setTimeout(() => {
      setScreen('recipient_order');
    }, 900);
    return () => clearTimeout(timer);
  }, [justSent, setScreen]);

  const onSubmit = (e: React.FormEvent) => {
    if (justSent) {
      e.preventDefault();
      return;
    }
    handleSubmitProposal(e);
    setJustSent(true);
  };

  return (
    <div className="px-5 pt-4 pb-12 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('recipient_order')}
        rightSlot={
          <span className={`text-xs font-semibold ${secondaryText(darkMode)}`}>
            {t.proposeChange}
          </span>
        }
      />

      <div className="space-y-1">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          Suggest an update
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>
          Original terms stay locked unless {activeOrder.buyerName} accepts your proposal.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Previously Agreed (Locked) */}
        <div className={`rounded-2xl p-4 border space-y-1.5 ${subtleSurface(darkMode)}`}>
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${secondaryText(
                darkMode
              )}`}
            >
              <Lock className="w-3 h-3" />
              {t.previouslyAgreed} (v{activeOrder.version})
            </span>
          </div>
          <div className="flex items-baseline justify-between pt-1">
            <span className={`text-sm font-bold ${primaryText(darkMode)}`}>
              {activeOrder.quantity} {activeOrder.unit}
            </span>
            <span className={`text-sm font-bold tabular-nums ${secondaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>

        {/* Newly Proposed */}
        <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
          <div className="flex items-center justify-between">
            <span
              className={`text-[11px] font-bold uppercase tracking-wider ${
                darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
              }`}
            >
              {t.newlyProposed}
            </span>
            {qtyDiff !== 0 && (
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                  qtyDiff < 0
                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                    : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                }`}
              >
                {qtyDiff > 0 ? `+${qtyDiff}` : qtyDiff} {activeOrder.unit} (
                {totalDiff > 0 ? `+${formatINR(totalDiff)}` : formatINR(totalDiff)})
              </span>
            )}
          </div>

          <div className="space-y-1.5">
            <label className={`block text-xs font-bold ${primaryText(darkMode)}`}>
              Proposed quantity ({activeOrder.unit})
            </label>
            <input
              type="number"
              min="1"
              value={proposedQty}
              onChange={(e) => setProposedQty(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border-2 border-[#5B5CE2] text-base font-extrabold tabular-nums focus:outline-none ${
                darkMode ? 'bg-[#1C263B] text-white' : 'bg-[#EEF0FF]/35 text-[#172033]'
              }`}
            />
            <p className={`text-xs ${secondaryText(darkMode)}`}>
              Updated total at {formatINR(activeOrder.rate)}/
              {activeOrder.unit.slice(0, -1) || 'unit'}:{' '}
              <strong
                className={`tabular-nums ${darkMode ? 'text-[#A5A6F6]' : 'text-[#5B5CE2]'}`}
              >
                {formatINR(previewTotal)}
              </strong>
            </p>
          </div>

          <div className="space-y-1.5">
            <label className={`block text-xs font-bold ${primaryText(darkMode)}`}>
              Reason (optional)
            </label>
            <input
              type="text"
              value={proposalReason}
              onChange={(e) => setProposalReason(e.target.value)}
              placeholder="e.g. 90 bags ready for immediate dispatch"
              className={`w-full px-3.5 py-3 rounded-xl border text-sm focus:outline-none focus:border-[#5B5CE2] ${
                darkMode
                  ? 'bg-[#1C263B] border-[#27334D] text-white'
                  : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
              }`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={justSent}
          className={`w-full py-4 px-5 rounded-2xl text-white font-semibold text-[15px] shadow-sm flex items-center justify-center gap-2 transition-all duration-300 ${
            justSent
              ? 'bg-emerald-600 shadow-emerald-600/20'
              : 'bg-[#5B5CE2] hover:bg-[#4B4CD4] shadow-[#5B5CE2]/20 active:scale-[0.98]'
          }`}
        >
          {justSent ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Proposal sent!</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send change proposal</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
