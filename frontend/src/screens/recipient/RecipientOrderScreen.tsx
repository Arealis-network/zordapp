import React from 'react';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientOrderScreen: React.FC = () => {
  const {
    darkMode,
    t,
    goTab,
    activeOrder,
    proposalSentBanner,
    setScreen,
    setProposedQty,
    setProposalReason,
    evidenceInputRef,
    handleEvidenceUpload,
    setShowQuestionSheet,
  } = useZord();

  const isMutuallyAccepted = activeOrder.mutuallyAccepted;

  return (
    <div className="px-5 pt-4 pb-12 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <ZordLogo size="sm" dark={darkMode} />
        <button
          onClick={() => goTab('home')}
          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border ${
            darkMode
              ? 'bg-slate-900 text-slate-200 border-slate-800'
              : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}
        >
          <span>{t.switchToBuyerView}</span>
        </button>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" /> {t.verifiedAs}: {activeOrder.counterpartyName}
        </span>
        <span className="text-xs font-bold text-slate-400">v{activeOrder.version}</span>
      </div>

      {proposalSentBanner && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-center gap-2.5 text-amber-900 animate-fadeIn">
          <Clock className="w-4 h-4 text-amber-600 shrink-0" />
          <p className="text-xs font-bold">
            Change request sent. Waiting for {activeOrder.buyerName} to respond.
          </p>
        </div>
      )}

      {isMutuallyAccepted && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200/90 p-3.5 flex items-center gap-2.5 text-emerald-900">
          <Lock className="w-4 h-4 text-emerald-700 shrink-0" />
          <div className="text-xs">
            <p className="font-bold">
              Version {activeOrder.lockedVersion} — Accepted by both parties.
            </p>
            <p className="text-emerald-700 text-[11px]">Locked shared record</p>
          </div>
        </div>
      )}

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-3.5 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {t.orderFrom} {activeOrder.buyerName}
          </p>
          <h1
            className={`text-xl font-bold mt-0.5 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {activeOrder.quantity} {activeOrder.product}
          </h1>
        </div>

        <div
          className={`space-y-2 text-xs pt-2 border-t ${
            darkMode ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <div className="flex justify-between">
            <span className="text-slate-500">{t.price}</span>
            <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {formatINR(activeOrder.rate)} {t.perBag}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">{t.deliveryTerms}</span>
            <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {activeOrder.deliveryDate}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">{t.payment}</span>
            <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {activeOrder.paymentTerms}
            </span>
          </div>
          <div
            className={`flex justify-between pt-2 border-t ${
              darkMode ? 'border-slate-800' : 'border-slate-100'
            }`}
          >
            <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.totalAmount}
            </span>
            <span
              className={`text-base font-extrabold ${
                darkMode ? 'text-indigo-400' : 'text-indigo-700'
              }`}
            >
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setScreen('recipient_confirm')}
          className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <CheckCircle2 className="w-5 h-5" />
          <span>{t.confirmOrder}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setProposedQty(Math.max(1, activeOrder.quantity - 10));
            setProposalReason('');
            setScreen('recipient_propose');
          }}
          className={`w-full py-3.5 px-4 rounded-2xl border font-semibold text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-indigo-500" />
          <span>{t.proposeChange}</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => evidenceInputRef.current?.click()}
            className={`py-3 px-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            <Upload className="w-4 h-4 text-slate-400" />
            <span>{t.uploadEvidence}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowQuestionSheet(true)}
            className={`py-3 px-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
                : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-slate-400" />
            <span>{t.askQuestion}</span>
          </button>
        </div>
        <input
          ref={evidenceInputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={handleEvidenceUpload}
        />
      </div>
    </div>
  );
};
