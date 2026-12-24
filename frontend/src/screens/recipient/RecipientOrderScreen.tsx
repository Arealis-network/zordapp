import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { primaryText, secondaryText, surfaceCard } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientOrderScreen: React.FC = () => {
  const {
    darkMode,
    t,
    activeOrder,
    proposalSentBanner,
    setScreen,
    setProposedQty,
    setProposalReason,
    evidenceInputRef,
    handleEvidenceUpload,
    setShowQuestionSheet,
    handleAcceptProposal,
    handleRejectProposal,
  } = useZord();

  const isMutuallyAccepted = activeOrder.mutuallyAccepted;

  return (
    <div className="px-5 pt-4 pb-12 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <ZordLogo size="sm" dark={darkMode} />
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
            darkMode
              ? 'bg-[#151D2E] border-[#232D42] text-[#94A3B8]'
              : 'bg-white border-[#E6E9F2] text-[#718096]'
          }`}
        >
          #{activeOrder.code} · v{activeOrder.version}
        </span>
      </div>

      {/* Verified Identity Pill */}
      <div className="flex items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
            darkMode
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> {t.verifiedAs}: {activeOrder.counterpartyName}
        </span>
      </div>

      {/* Status Banners */}
      {proposalSentBanner && (
        <div
          className={`rounded-2xl border p-3.5 flex items-center gap-2.5 animate-fadeIn ${
            darkMode
              ? 'bg-amber-950/30 border-amber-500/30 text-amber-200'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <Clock className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="text-xs font-semibold">
            Change request sent. Waiting for {activeOrder.buyerName} to respond.
          </p>
        </div>
      )}

      {isMutuallyAccepted && !activeOrder.pendingProposal && (
        <div
          className={`rounded-2xl border p-4 flex items-start gap-3 ${
            darkMode
              ? 'bg-emerald-950/25 border-emerald-500/30 text-emerald-200'
              : 'bg-emerald-50 border-emerald-200/90 text-emerald-950'
          }`}
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <div className="text-xs space-y-0.5">
            <p className="font-bold">
              Version {activeOrder.lockedVersion} — {t.mutuallyAcceptedTitle}
            </p>
            <p className={darkMode ? 'text-emerald-300/80' : 'text-emerald-700'}>
              {t.mutuallyAcceptedDesc}
            </p>
          </div>
        </div>
      )}

      {activeOrder.pendingProposal && activeOrder.pendingProposal.status === 'countered' && (
        <div
          className={`rounded-2xl p-4 border space-y-3 animate-fadeIn ${
            darkMode ? 'bg-amber-950/30 border-amber-500/30' : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                darkMode ? 'text-amber-300' : 'text-amber-900'
              }`}
            >
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Counter-offer from {activeOrder.buyerName}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200">
              Action needed
            </span>
          </div>

          <div
            className={`rounded-xl p-3 border text-xs space-y-1 ${
              darkMode
                ? 'bg-[#151D2E] border-amber-500/20 text-[#F1F5F9]'
                : 'bg-white border-amber-200/60 text-[#172033]'
            }`}
          >
            <p className="font-bold">
              Proposed Quantity: {activeOrder.pendingProposal.oldValue} →{' '}
              <span className="text-[#5B5CE2] dark:text-[#8B8CF8]">
                {activeOrder.pendingProposal.newValue} {activeOrder.unit}
              </span>
            </p>
            <p className={secondaryText(darkMode)}>
              New total:{' '}
              <strong className="tabular-nums">
                {formatINR(activeOrder.pendingProposal.newTotal)}
              </strong>
            </p>
            <p className={`italic ${secondaryText(darkMode)}`}>
              “{activeOrder.pendingProposal.reason}”
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleAcceptProposal}
              className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition active:scale-95"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => {
                setProposedQty(activeOrder.pendingProposal?.newValue ?? activeOrder.quantity);
                setProposalReason('');
                setScreen('recipient_propose');
              }}
              className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition active:scale-95 ${
                darkMode
                  ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
                  : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
              }`}
            >
              Counter
            </button>
            <button
              type="button"
              onClick={handleRejectProposal}
              className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition active:scale-95 ${
                darkMode
                  ? 'bg-[#151D2E] hover:bg-rose-950/40 text-rose-400 border-[#232D42]'
                  : 'bg-white hover:bg-rose-50 text-rose-600 border-[#E6E9F2]'
              }`}
            >
              Decline
            </button>
          </div>
        </div>
      )}

      {activeOrder.pendingProposal && activeOrder.pendingProposal.status === 'pending' && (
        <div
          className={`rounded-2xl border p-3.5 flex items-center gap-2.5 ${
            darkMode
              ? 'bg-[#5B5CE2]/15 border-[#5B5CE2]/30 text-[#E0E2FE]'
              : 'bg-[#EEF0FF] border-[#DCE0FE] text-[#4B4CD4]'
          }`}
        >
          <Clock className="w-4 h-4 shrink-0" />
          <div className="text-xs">
            <p className="font-bold">
              Your change request ({activeOrder.pendingProposal.newValue} {activeOrder.unit}) is
              with {activeOrder.buyerName}.
            </p>
            <p className="opacity-80 text-[11px]">Waiting for their response…</p>
          </div>
        </div>
      )}

      {/* Order Summary Card */}
      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div>
          <p className={`text-[11px] font-semibold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            {t.orderFrom} {activeOrder.buyerName}
          </p>
          <h1 className={`text-xl font-bold mt-1 tracking-tight ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {activeOrder.product}
          </h1>
        </div>

        <div
          className={`space-y-2.5 text-xs pt-3 border-t ${
            darkMode ? 'border-[#232D42]' : 'border-[#EEF1F7]'
          }`}
        >
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.price}</span>
            <span className={`font-bold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.rate)} {t.perBag}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.deliveryTerms}</span>
            <span className={`font-bold ${primaryText(darkMode)}`}>{activeOrder.deliveryDate}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.payment}</span>
            <span className={`font-bold text-right ${primaryText(darkMode)}`}>
              {activeOrder.paymentTerms}
            </span>
          </div>
          <div
            className={`flex justify-between items-center pt-3 border-t ${
              darkMode ? 'border-[#232D42]' : 'border-[#EEF1F7]'
            }`}
          >
            <span className={`font-bold text-sm ${primaryText(darkMode)}`}>{t.totalAmount}</span>
            <span
              className={`text-lg font-extrabold tabular-nums ${
                darkMode ? 'text-[#A5A6F6]' : 'text-[#5B5CE2]'
              }`}
            >
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Four Primary Recipient Actions */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setScreen('recipient_confirm')}
          className="w-full py-4 px-5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-[15px] shadow-sm shadow-[#5B5CE2]/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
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
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4 text-[#5B5CE2]" />
          <span>{t.proposeChange}</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          <button
            type="button"
            onClick={() => evidenceInputRef.current?.click()}
            className={`py-3.5 px-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
              darkMode
                ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
                : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
            }`}
          >
            <Upload className={`w-4 h-4 ${secondaryText(darkMode)}`} />
            <span>{t.uploadEvidence}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowQuestionSheet(true)}
            className={`py-3.5 px-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
              darkMode
                ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
                : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
            }`}
          >
            <HelpCircle className={`w-4 h-4 ${secondaryText(darkMode)}`} />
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
