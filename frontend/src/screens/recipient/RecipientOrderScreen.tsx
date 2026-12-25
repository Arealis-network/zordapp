import React from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lock,
  SlidersHorizontal,
  Upload,
} from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import {
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
} from '../../components/ui/Primitives';
import {
  localizeDeliveryDate,
  localizePaymentTerms,
  localizeProduct,
  localizeUnit,
} from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientOrderScreen: React.FC = () => {
  const {
    darkMode,
    language,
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
    toggleReminderDone,
  } = useZord();

  const isMutuallyAccepted = activeOrder.mutuallyAccepted;
  const incomingReminders = (activeOrder.reminders || []).filter(
    (r) => r.status === 'pending' && r.sentInApp
  );

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted flex items-center justify-between ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <ZordLogo size="sm" dark={darkMode} />
        <span className="text-[15px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
          #{activeOrder.code}
        </span>
      </div>

      {/* Verified Identity Pill */}
      <div>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold border ${
            darkMode
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              : 'bg-[#EEF7F2] text-[#1E6B45] border-[#1E6B45]/25'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> {t.verifiedAs}: {activeOrder.counterpartyName}
        </span>
      </div>

      {/* Incoming In-App Reminders from Buyer */}
      {incomingReminders.length > 0 && (
        <div className="space-y-2">
          {incomingReminders.map((rem) => {
            const detailText =
              rem.type === 'supplier_delivery'
                ? `${t.supplierDelivery}: ${rem.remainingQty ?? 0} ${localizeUnit(
                    rem.unit || activeOrder.unit,
                    language
                  )}`
                : rem.type === 'payment_receive'
                ? `${t.toPay}: ${formatINR(rem.amount || 0)}`
                : `${t.toReceive}: ${formatINR(rem.amount || 0)}`;
            return (
              <div
                key={rem.id}
                className={`rounded-lg border p-3.5 flex items-start justify-between gap-3 animate-fadeIn ${subtleSurface(
                  darkMode
                )}`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <Bell className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0 mt-0.5" />
                  <div className="min-w-0 space-y-0.5">
                    <p className={`text-xs font-extrabold ${primaryText(darkMode)}`}>
                      {t.reminderFrom} {rem.sentBy || activeOrder.buyerName}
                    </p>
                    <p className={`text-xs font-bold ${primaryText(darkMode)}`}>
                      {detailText} · {rem.dueDate}
                    </p>
                    {rem.note && (
                      <p className={`text-[11px] ${secondaryText(darkMode)}`}>{rem.note}</p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReminderDone(rem.id, activeOrder.id)}
                  className={`px-3 py-1.5 text-xs shrink-0 ${primaryBtn()}`}
                >
                  {t.gotItBtn}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Status Banners */}
      {proposalSentBanner && (
        <div
          className={`rounded-lg border p-3.5 flex items-center gap-2.5 animate-fadeIn ${
            darkMode
              ? 'bg-[#161922] border-[#E87C6E]/60 text-[#E87C6E]'
              : 'bg-white border-[#A8281A] text-[#A8281A]'
          }`}
        >
          <Clock className="w-4 h-4 shrink-0" />
          <p className="text-xs font-bold">
            Change request sent. Waiting for {activeOrder.buyerName} to respond.
          </p>
        </div>
      )}

      {isMutuallyAccepted && !activeOrder.pendingProposal && (
        <div
          className={`rounded-lg border p-3.5 flex items-start gap-2.5 ${
            darkMode
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200'
              : 'bg-[#EEF7F2] border-[#1E6B45]/30 text-[#1E6B45]'
          }`}
        >
          <Lock className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="text-[13px] space-y-0.5">
            <p className="font-extrabold">{t.mutuallyAcceptedTitle}</p>
            <p className="opacity-90">{t.mutuallyAcceptedDesc}</p>
          </div>
        </div>
      )}

      {activeOrder.pendingProposal && activeOrder.pendingProposal.status === 'countered' && (
        <div
          className={`rounded-lg p-4 border space-y-3 animate-fadeIn ${
            darkMode ? 'bg-[#161922] border-[#E87C6E]/60' : 'bg-white border-[#A8281A]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
              <AlertCircle className="w-4 h-4" />
              {t.counterOfferFrom} {activeOrder.buyerName}
            </span>
          </div>

          <div className={`rounded-lg p-3 border text-xs space-y-1 ${subtleSurface(darkMode)}`}>
            <p className={`font-extrabold ${primaryText(darkMode)}`}>
              {t.proposedQuantity}: {activeOrder.pendingProposal.oldValue} →{' '}
              <span className="text-[#282D86] dark:text-[#9BA1F7]">
                {activeOrder.pendingProposal.newValue} {activeOrder.unit}
              </span>
            </p>
            <p className={secondaryText(darkMode)}>
              {t.newTotal}:{' '}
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
              className="py-2.5 px-2 rounded-lg bg-[#282D86] hover:bg-[#1F236B] text-white text-xs font-bold transition"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={() => {
                setProposedQty(activeOrder.pendingProposal?.newValue ?? activeOrder.quantity);
                setProposalReason('');
                setScreen('recipient_propose');
              }}
              className={`py-2.5 px-2 text-xs ${secondaryBtn(darkMode)}`}
            >
              {t.counter}
            </button>
            <button
              type="button"
              onClick={handleRejectProposal}
              className="py-2.5 px-2 rounded-lg border border-[#A8281A] text-[#A8281A] dark:text-[#E87C6E] text-xs font-bold transition"
            >
              {t.decline}
            </button>
          </div>
        </div>
      )}

      {activeOrder.pendingProposal && activeOrder.pendingProposal.status === 'pending' && (
        <div className={`rounded-lg border p-3.5 flex items-center gap-2.5 ${subtleSurface(darkMode)}`}>
          <Clock className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0" />
          <div className="text-xs">
            <p className={`font-bold ${primaryText(darkMode)}`}>{t.changeRequestWith}</p>
            <p className={secondaryText(darkMode)}>{t.waitingForReply}</p>
          </div>
        </div>
      )}

      {/* Order Summary Ledger */}
      <div className="space-y-3">
        <div>
          <p className={`text-[11px] font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            {t.orderFrom} {activeOrder.buyerName}
          </p>
          <h1 className={`text-[26px] leading-[1.18] font-extrabold tracking-[-0.025em] mt-1 ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {localizeProduct(activeOrder.product, language)}
          </h1>
        </div>

        <div
          className={`divide-y text-[14px] ${
            darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
          }`}
        >
          <div className="py-3 flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.price}</span>
            <span className={`font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.rate)} {t.perBag}
            </span>
          </div>
          <div className="py-3 flex justify-between gap-2 text-[13px]">
            <span className={secondaryText(darkMode)}>{t.deliveryTerms}</span>
            <span className={`font-extrabold ${primaryText(darkMode)}`}>
              {localizeDeliveryDate(activeOrder.deliveryDate, language)}
            </span>
          </div>
          <div className="py-3 flex justify-between gap-2 text-[13px]">
            <span className={secondaryText(darkMode)}>{t.payment}</span>
            <span className={`font-extrabold text-right ${primaryText(darkMode)}`}>
              {localizePaymentTerms(activeOrder.paymentTerms, language)}
            </span>
          </div>
          <div
            className={`py-3.5 flex justify-between items-center border-b-2 ${
              darkMode ? 'border-[#F2F3F7]' : 'border-[#171A2B]'
            }`}
          >
            <span className={`font-extrabold text-[14px] ${primaryText(darkMode)}`}>
              {t.totalAmount}
            </span>
            <span className={`text-[20px] font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>
      </div>

      {/* Four Primary Recipient Actions */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={() => setScreen('recipient_confirm')}
          className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${primaryBtn()}`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{t.confirmOrder}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setProposedQty(Math.max(1, activeOrder.quantity - 10));
            setProposalReason('');
            setScreen('recipient_propose');
          }}
          className={`w-full py-3.5 px-4 text-[14px] flex items-center justify-center gap-2 ${secondaryBtn(
            darkMode
          )}`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>{t.proposeChange}</span>
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => evidenceInputRef.current?.click()}
            className={`py-3 px-3 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
              darkMode
            )}`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{t.uploadEvidence}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowQuestionSheet(true)}
            className={`py-3 px-3 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
              darkMode
            )}`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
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
