import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import {
  ScreenHeader,
  primaryBtn,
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
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('recipient_order')}
        backLabel="Back"
        rightSlot={
          <span className="text-[14px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
            #{activeOrder.code}
          </span>
        }
      />

      <div className="space-y-1.5">
        <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          Suggest an update
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>
          Original terms stay locked unless {activeOrder.buyerName} accepts your proposal.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {/* Previously Agreed (Locked) */}
        <div className={`rounded-lg p-3.5 border space-y-1 ${subtleSurface(darkMode)}`}>
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${secondaryText(darkMode)}`}>
            <Lock className="w-3 h-3" />
            {t.previouslyAgreed} (v{activeOrder.version})
          </span>
          <div className="flex items-baseline justify-between pt-0.5">
            <span className={`text-sm font-extrabold ${primaryText(darkMode)}`}>
              {activeOrder.quantity} {activeOrder.unit}
            </span>
            <span className={`text-sm font-extrabold tabular-nums ${secondaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>

        {/* Newly Proposed */}
        <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-[#282D86] dark:text-[#9BA1F7]">
              {t.newlyProposed}
            </span>
            {qtyDiff !== 0 && (
              <span
                className={`text-[11px] font-extrabold px-2 py-0.5 rounded-md tabular-nums ${
                  qtyDiff < 0
                    ? 'bg-[#FDF2F0] text-[#A8281A] dark:bg-[#E87C6E]/15 dark:text-[#E87C6E]'
                    : 'bg-[#EEF7F2] text-[#1E6B45] dark:bg-emerald-500/15 dark:text-emerald-300'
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
              className={`w-full px-3.5 py-2.5 rounded-lg border-2 border-[#282D86] text-base font-extrabold tabular-nums focus:outline-none ${
                darkMode ? 'bg-[#1E2233] text-white' : 'bg-[#ECEEFF]/35 text-[#171A2B]'
              }`}
            />
            <p className={`text-xs ${secondaryText(darkMode)}`}>
              Updated total at {formatINR(activeOrder.rate)}/
              {activeOrder.unit.slice(0, -1) || 'unit'}:{' '}
              <strong className={`tabular-nums ${primaryText(darkMode)}`}>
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
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#282D86] ${
                darkMode
                  ? 'bg-[#1E2233] border-[#2E344D] text-white'
                  : 'bg-white border-[#D9DCE6] text-[#171A2B]'
              }`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={justSent}
          className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${
            justSent
              ? 'rounded-lg bg-[#1E6B45] text-white font-bold'
              : primaryBtn()
          }`}
        >
          {justSent ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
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
