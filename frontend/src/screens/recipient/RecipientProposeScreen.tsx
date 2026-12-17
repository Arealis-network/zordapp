import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, Send } from 'lucide-react';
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
  const previewTotal = Math.max(1, Number(proposedQty) || 0) * activeOrder.rate;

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
      <div className="flex items-center justify-between">
        <button
          onClick={() => setScreen('recipient_order')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold text-slate-400">{t.proposeChange}</span>
        <div className="w-10" />
      </div>

      <div className="space-y-1">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Suggest an update
        </h1>
        <p className="text-xs text-slate-500">
          Original terms stay locked unless {activeOrder.buyerName} accepts your proposal.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div
          className={`rounded-3xl p-5 border space-y-4 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Original quantity</span>
            <span className={`font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
              {activeOrder.quantity} {activeOrder.unit} ({formatINR(activeOrder.total)})
            </span>
          </div>

          <div className="space-y-1.5">
            <label
              className={`block text-xs font-bold ${
                darkMode ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              Proposed quantity ({activeOrder.unit})
            </label>
            <input
              type="number"
              min="1"
              value={proposedQty}
              onChange={(e) => setProposedQty(e.target.value)}
              className={`w-full px-4 py-3 rounded-2xl border-2 border-indigo-600 text-base font-extrabold focus:outline-none ${
                darkMode ? 'bg-slate-800 text-white' : 'bg-indigo-50/30 text-slate-900'
              }`}
            />
            <p className="text-xs text-slate-500">
              Updated total at {formatINR(activeOrder.rate)}/{activeOrder.unit.slice(0, -1) || 'unit'}:{' '}
              <strong className={darkMode ? 'text-indigo-300' : 'text-indigo-700'}>
                {formatINR(previewTotal)}
              </strong>
            </p>
          </div>

          <div className="space-y-1.5">
            <label
              className={`block text-xs font-bold ${
                darkMode ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              Reason (optional)
            </label>
            <input
              type="text"
              value={proposalReason}
              onChange={(e) => setProposalReason(e.target.value)}
              placeholder="e.g. 90 bags ready for immediate dispatch"
              className={`w-full px-3.5 py-3 rounded-2xl border text-sm focus:outline-none focus:border-indigo-600 ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-900'
              }`}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={justSent}
          className={`w-full py-4 px-5 rounded-2xl text-white font-semibold text-[15px] shadow-md flex items-center justify-center gap-2 transition-all duration-300 ${
            justSent
              ? 'bg-emerald-600 shadow-emerald-600/25 scale-[1.01]'
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20 active:scale-[0.98]'
          }`}
        >
          {justSent ? (
            <>
              <CheckCircle2 className="w-5 h-5 animate-bounce" />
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
