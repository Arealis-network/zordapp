import React from 'react';
import {
  AlertCircle,
  Bell,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  FileCheck,
  Send,
  Share2,
  Truck,
  Upload,
} from 'lucide-react';
import {
  ProgressBar,
  ScreenHeader,
  StatusBadge,
  getLocalizedStatusLabel,
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
import {
  localizeDeliveryDate,
  localizeHistoryTitle,
  localizeNextAction,
  localizePaymentTerms,
  localizeProduct,
  localizeTimeLabel,
  localizeUnit,
} from '../i18n/localizeData';
import { useZord } from '../store/ZordContext';
import { TrackingTabId } from '../types/zord';
import { formatINR } from '../utils/formatters';

export const OrderTrackingScreen: React.FC = () => {
  const {
    darkMode,
    language,
    t,
    activeOrder,
    goTab,
    openRelationship,
    setScreen,
    showCounterBox,
    setShowCounterBox,
    counterQty,
    setCounterQty,
    handleSendCounterProposal,
    handleAcceptProposal,
    handleRejectProposal,
    setShowDeliverySheet,
    setShowPaymentSheet,
    setShowReminderSheet,
    reminders,
    toggleReminderDone,
    sendReminderInApp,
    trackingTab,
    setTrackingTab,
    evidenceInputRef,
    handleEvidenceUpload,
  } = useZord();

  const remainingQty = Math.max(0, activeOrder.quantity - activeOrder.deliveredQty);
  const outstandingAmt = Math.max(0, activeOrder.total - activeOrder.paidAmount);
  const deliveryPercent =
    activeOrder.quantity > 0
      ? Math.min(100, Math.round((activeOrder.deliveredQty / activeOrder.quantity) * 100))
      : 0;
  const orderReminders = reminders.filter(
    (r) => r.orderId === activeOrder.id && r.status === 'pending'
  );

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => goTab('home')}
        backLabel={t.back}
        subtitle={`#${activeOrder.code}`}
        rightSlot={
          <div className="flex items-center gap-2.5">
            <span className="text-[15px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
              #{activeOrder.code}
            </span>
            <button
              type="button"
              onClick={() => setScreen('share')}
              aria-label="Share order link"
              className={`p-1.5 rounded-md border transition ${
                darkMode
                  ? 'border-[#2A2F3F] text-[#9BA1F7] hover:bg-[#1E2233]'
                  : 'border-[#D9DCE6] text-[#282D86] hover:bg-[#ECEEFF]'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        }
      />

      {/* Counterparty & Status Header */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => openRelationship(activeOrder.counterpartyId)}
            className="text-left group flex items-center gap-1 min-w-0"
          >
            <h1
              className={`text-[26px] leading-[1.18] font-extrabold tracking-[-0.025em] truncate group-hover:underline ${primaryText(
                darkMode
              )}`}
            >
              {activeOrder.counterpartyName}
            </h1>
            <ChevronRight className={`w-4 h-4 shrink-0 ${secondaryText(darkMode)}`} />
          </button>
          <StatusBadge
            status={activeOrder.status}
            label={getLocalizedStatusLabel(activeOrder.status, t)}
            darkMode={darkMode}
          />
        </div>
        <div className={`border-b-2 ${darkMode ? 'border-[#F2F3F7]' : 'border-[#171A2B]'}`} />
      </div>

      {/* Current Order Position Card */}
      <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
        <div className="flex items-center justify-between">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            {t.currentOrderPosition}
          </span>
          <span className={`text-xs font-extrabold tabular-nums ${primaryText(darkMode)}`}>
            {deliveryPercent}% {t.fulfilled}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className={`rounded-lg p-2.5 border ${subtleSurface(darkMode)}`}>
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>{t.totalQty}</p>
            <p className={`text-lg font-extrabold tabular-nums mt-0.5 ${primaryText(darkMode)}`}>
              {activeOrder.quantity}
            </p>
            <p className={`text-[10px] ${secondaryText(darkMode)}`}>{activeOrder.unit}</p>
          </div>
          <div
            className={`rounded-lg border p-2.5 ${
              darkMode
                ? 'bg-emerald-500/10 border-emerald-500/25'
                : 'bg-[#EEF7F2] border-[#1E6B45]/25'
            }`}
          >
            <p className="text-[11px] text-[#1E6B45] dark:text-emerald-300 font-semibold">
              {t.delivered}
            </p>
            <p className="text-lg font-extrabold tabular-nums text-[#1E6B45] dark:text-emerald-300 mt-0.5">
              {activeOrder.deliveredQty}
            </p>
            <p className="text-[10px] text-[#1E6B45]/80 dark:text-emerald-300/80">
              {activeOrder.unit}
            </p>
          </div>
          <div
            className={`rounded-lg border p-2.5 ${
              darkMode
                ? 'bg-[#E87C6E]/10 border-[#E87C6E]/25'
                : 'bg-[#FDF2F0] border-[#A8281A]/25'
            }`}
          >
            <p className="text-[11px] text-[#A8281A] dark:text-[#E87C6E] font-semibold">
              {t.remaining}
            </p>
            <p className="text-lg font-extrabold tabular-nums text-[#A8281A] dark:text-[#E87C6E] mt-0.5">
              {remainingQty}
            </p>
            <p className="text-[10px] text-[#A8281A]/80 dark:text-[#E87C6E]/80">
              {activeOrder.unit}
            </p>
          </div>
        </div>

        <ProgressBar
          percent={deliveryPercent}
          darkMode={darkMode}
          tone={deliveryPercent === 100 ? 'emerald' : 'indigo'}
        />

        {/* Financial Position */}
        <div
          className={`rounded-lg p-3 border flex items-center justify-between gap-2 ${subtleSurface(
            darkMode
          )}`}
        >
          <div>
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>
              {t.outstandingAmount}
            </p>
            <p className={`text-lg font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(outstandingAmt)}
            </p>
          </div>
          <div className="text-right">
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>{t.totalValue}</p>
            <p className={`text-sm font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </p>
          </div>
        </div>

        {/* Next Action Banner */}
        <div className={`rounded-lg p-3 flex items-start gap-2.5 border ${subtleSurface(darkMode)}`}>
          <Clock className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0 mt-0.5" />
          <p className={`text-xs font-bold leading-relaxed ${primaryText(darkMode)}`}>
            {localizeNextAction(activeOrder, language)}
          </p>
        </div>
      </div>

      {/* Pending Change Proposal Card (Brick-red alert border matching reference) */}
      {activeOrder.pendingProposal && (
        <div
          className={`rounded-lg p-4 border space-y-3 animate-fadeIn ${
            darkMode ? 'bg-[#161922] border-[#E87C6E]/60' : 'bg-white border-[#A8281A]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
              <AlertCircle className="w-4 h-4" />
              {t.changeProposedBy} {activeOrder.pendingProposal.proposedBy}
            </span>
            <span className="text-[11px] font-bold text-[#A8281A] dark:text-[#E87C6E]">
              {activeOrder.pendingProposal.status === 'countered'
                ? t.awaitingCounterparty
                : t.pending}
            </span>
          </div>

          <div className={`rounded-lg p-3 border text-xs space-y-1 ${subtleSurface(darkMode)}`}>
            <p className={`font-extrabold ${primaryText(darkMode)}`}>
              {t.quantity}: {activeOrder.pendingProposal.oldValue} →{' '}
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

          {activeOrder.pendingProposal.status === 'pending' && showCounterBox && (
            <div className={`${surfaceCard(darkMode)} p-3 space-y-2`}>
              <label className={`block text-[11px] font-bold ${secondaryText(darkMode)}`}>
                {t.counterQuantity} ({activeOrder.unit})
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={counterQty}
                  onChange={(e) => setCounterQty(e.target.value)}
                  className={`flex-1 px-3 py-2 rounded-lg border text-sm font-bold tabular-nums focus:outline-none focus:border-[#282D86] ${
                    darkMode
                      ? 'bg-[#1E2233] border-[#2E344D] text-white'
                      : 'bg-white border-[#D9DCE6] text-[#171A2B]'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleSendCounterProposal}
                  className={`px-3.5 py-2 text-xs ${primaryBtn()}`}
                >
                  {t.sendCounter}
                </button>
              </div>
            </div>
          )}

          {activeOrder.pendingProposal.status === 'pending' ? (
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleAcceptProposal}
                className={`py-2.5 px-2 text-xs ${primaryBtn()}`}
              >
                {t.acceptChange}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCounterQty(activeOrder.pendingProposal?.newValue ?? activeOrder.quantity);
                  setShowCounterBox((prev) => !prev);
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
                {t.reject}
              </button>
            </div>
          ) : (
            <p className="text-[11px] font-bold text-[#A8281A] dark:text-[#E87C6E]">
              Waiting for {activeOrder.counterpartyName} to accept or counter your offer.
            </p>
          )}
        </div>
      )}

      {/* Primary Action Row */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setShowDeliverySheet(true)}
          className={`py-3 px-2 text-xs flex items-center justify-center gap-1.5 ${primaryBtn()}`}
        >
          <Truck className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t.logDelivery}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowPaymentSheet(true)}
          className={`py-3 px-2 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
            darkMode
          )}`}
        >
          <CreditCard className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t.recordPayment}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowReminderSheet(true)}
          className={`py-3 px-2 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
            darkMode
          )}`}
        >
          <Bell className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{t.setReminder}</span>
        </button>
      </div>

      {/* Active Reminders for this Order */}
      {orderReminders.length > 0 && (
        <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5`}>
          <div className="flex items-center justify-between">
            <h3 className={`text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${primaryText(darkMode)}`}>
              <Bell className="w-3.5 h-3.5 text-[#282D86] dark:text-[#9BA1F7]" />
              <span>{t.remindersTitle}</span>
            </h3>
          </div>
          <div className="space-y-2">
            {orderReminders.map((rem) => {
              const typeLabel =
                rem.type === 'payment_receive'
                  ? `${t.toReceive} · ${formatINR(rem.amount || 0)}`
                  : rem.type === 'payment_pay'
                  ? `${t.toPay} · ${formatINR(rem.amount || 0)}`
                  : `${t.supplierDelivery} · ${rem.remainingQty ?? remainingQty} ${localizeUnit(
                      rem.unit || activeOrder.unit,
                      language
                    )}`;
              return (
                <div
                  key={rem.id}
                  className={`rounded-lg p-3 border space-y-2 ${subtleSurface(darkMode)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className={`text-xs font-extrabold ${primaryText(darkMode)}`}>
                        {typeLabel}
                      </p>
                      <p className={`text-[11px] ${secondaryText(darkMode)}`}>
                        {rem.dueDate}
                        {rem.note ? ` · ${rem.note}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleReminderDone(rem.id, rem.orderId)}
                      className={`px-2 py-1 text-[11px] shrink-0 ${secondaryBtn(darkMode)}`}
                    >
                      {t.markDone}
                    </button>
                  </div>
                  {rem.sentInApp ? (
                    <div className="flex items-center justify-between pt-0.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1E6B45] dark:text-emerald-300">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t.reminderSentLabel}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => sendReminderInApp(rem)}
                        className={`text-[11px] font-bold underline ${
                          darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
                        }`}
                      >
                        {t.sendReminderInApp}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => sendReminderInApp(rem)}
                      className={`w-full py-2 text-xs flex items-center justify-center gap-1.5 ${primaryBtn()}`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.sendReminderInApp}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Segmented Tabs */}
      <div
        className={`grid grid-cols-3 border rounded-lg overflow-hidden ${
          darkMode ? 'border-[#2A2F3F]' : 'border-[#D9DCE6]'
        }`}
      >
        {(
          [
            { id: 'overview', label: t.detailsAndProofTab },
            { id: 'deliveries', label: t.deliveriesAndPayTab },
            { id: 'history', label: t.historyTab },
          ] as { id: TrackingTabId; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTrackingTab(tab.id)}
            className={`py-2.5 text-xs font-bold transition ${
              trackingTab === tab.id
                ? darkMode
                  ? 'bg-[#282D86]/40 text-[#9BA1F7]'
                  : 'bg-[#ECEEFF] text-[#282D86]'
                : darkMode
                ? 'bg-[#161922] text-[#9DA3B8]'
                : 'bg-white text-[#5B6073]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {trackingTab === 'overview' && (
        <div className="space-y-4">
          <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5 text-xs`}>
            <h3 className={`font-extrabold text-sm ${primaryText(darkMode)}`}>{t.orderDetails}</h3>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.product}</span>
              <span className={`font-bold ${primaryText(darkMode)}`}>
                {localizeProduct(activeOrder.product, language)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.rate}</span>
              <span className={`font-bold tabular-nums ${primaryText(darkMode)}`}>
                {formatINR(activeOrder.rate)} {t.perBag}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.delivery}</span>
              <span className={`font-bold ${primaryText(darkMode)}`}>
                {localizeDeliveryDate(activeOrder.deliveryDate, language)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.paymentTerms}</span>
              <span className={`font-bold text-right ${primaryText(darkMode)}`}>
                {localizePaymentTerms(activeOrder.paymentTerms, language)}
              </span>
            </div>
          </div>

          <div className={`${surfaceCard(darkMode)} p-4 space-y-3`}>
            <div className="flex items-center justify-between">
              <h3 className={`font-extrabold text-sm ${primaryText(darkMode)}`}>
                {t.evidenceAndAttachments}
              </h3>
              <button
                type="button"
                onClick={() => evidenceInputRef.current?.click()}
                className={`text-xs font-bold underline flex items-center gap-1 ${
                  darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" /> {t.add}
              </button>
            </div>
            <input
              ref={evidenceInputRef}
              type="file"
              accept="image/*,.pdf"
              className="hidden"
              onChange={handleEvidenceUpload}
            />
            {activeOrder.evidence.length === 0 ? (
              <p className={`text-xs ${secondaryText(darkMode)}`}>{t.noEvidenceYet}</p>
            ) : (
              <div className="space-y-2">
                {activeOrder.evidence.map((ev) => (
                  <div
                    key={ev.id}
                    className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${subtleSurface(
                      darkMode
                    )}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCheck className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0" />
                      <span className={`font-bold truncate ${primaryText(darkMode)}`}>
                        {ev.name}
                      </span>
                    </div>
                    <span className={`text-[11px] shrink-0 ml-2 ${secondaryText(darkMode)}`}>
                      {ev.time}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {trackingTab === 'deliveries' && (
        <div className="space-y-4">
          <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5`}>
            <h3 className={`font-extrabold text-sm ${primaryText(darkMode)}`}>{t.deliveryUpdates}</h3>
            {activeOrder.deliveries.length === 0 ? (
              <p className={`text-xs ${secondaryText(darkMode)}`}>{t.noDeliveriesYet}</p>
            ) : (
              activeOrder.deliveries.map((d) => (
                <div
                  key={d.id}
                  className={`p-3 rounded-lg border flex items-start justify-between gap-2 ${subtleSurface(
                    darkMode
                  )}`}
                >
                  <div>
                    <p className={`text-xs font-extrabold ${primaryText(darkMode)}`}>
                      +{d.qty} {localizeUnit(activeOrder.unit, language)} {t.deliveredCountLabel}
                    </p>
                    <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>{d.note}</p>
                  </div>
                  <span className={`text-[11px] shrink-0 ${secondaryText(darkMode)}`}>{d.date}</span>
                </div>
              ))
            )}
          </div>

          <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5`}>
            <h3 className={`font-extrabold text-sm ${primaryText(darkMode)}`}>{t.paymentStatus}</h3>
            <div className="flex justify-between text-xs">
              <span className={secondaryText(darkMode)}>{t.paid}</span>
              <span className="font-extrabold tabular-nums text-[#1E6B45] dark:text-emerald-300">
                {formatINR(activeOrder.paidAmount)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className={secondaryText(darkMode)}>{t.outstandingAmount}</span>
              <span className="font-extrabold tabular-nums text-[#A8281A] dark:text-[#E87C6E]">
                {formatINR(outstandingAmt)}
              </span>
            </div>
            {activeOrder.payments.map((p) => (
              <div
                key={p.id}
                className={`p-2.5 rounded-lg border flex items-center justify-between text-xs ${subtleSurface(
                  darkMode
                )}`}
              >
                <span className={`font-bold tabular-nums ${primaryText(darkMode)}`}>
                  {formatINR(p.amount)} · {p.method}
                </span>
                <span className={`text-[11px] ${secondaryText(darkMode)}`}>{p.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {trackingTab === 'history' && (
        <div
          className={`divide-y ${
            darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
          }`}
        >
          {activeOrder.history.map((h) => (
            <div key={h.id} className="py-3.5 flex items-start gap-3">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  h.immutable
                    ? 'bg-[#282D86] text-white'
                    : 'border-2 border-[#A8281A] text-[#A8281A] dark:border-[#E87C6E] dark:text-[#E87C6E]'
                }`}
              >
                {h.immutable ? (
                  <Check className="w-3.5 h-3.5 stroke-[2.6]" />
                ) : (
                  <Clock className="w-3.5 h-3.5" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-[15px] font-extrabold leading-snug ${primaryText(darkMode)}`}>
                  {localizeHistoryTitle(h.title, language)}
                </p>
                <p className={`text-[13px] mt-0.5 ${secondaryText(darkMode)}`}>
                  {localizeTimeLabel(h.time, language)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
