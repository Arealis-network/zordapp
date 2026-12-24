import React from 'react';
import {
  AlertCircle,
  ChevronRight,
  Clock,
  CreditCard,
  FileCheck,
  History,
  Lock,
  Share2,
  Truck,
  Upload,
} from 'lucide-react';
import {
  ProgressBar,
  ScreenHeader,
  StatusBadge,
  primaryText,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
import { useZord } from '../store/ZordContext';
import { TrackingTabId } from '../types/zord';
import { formatINR } from '../utils/formatters';

export const OrderTrackingScreen: React.FC = () => {
  const {
    darkMode,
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

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => goTab('home')}
        subtitle={`#${activeOrder.code} · v${activeOrder.version}`}
        rightSlot={
          <button
            type="button"
            onClick={() => setScreen('share')}
            aria-label="Share order link"
            className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
              darkMode
                ? 'bg-[#151D2E] border-[#232D42] text-[#8B8CF8] hover:bg-[#1C263B]'
                : 'bg-white border-[#E6E9F2] text-[#5B5CE2] hover:bg-[#EEF0FF]/50'
            }`}
          >
            <Share2 className="w-4 h-4" />
          </button>
        }
      />

      {/* Counterparty & Status Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => openRelationship(activeOrder.counterpartyId)}
          className="text-left group flex items-center gap-1.5 min-w-0"
        >
          <h1
            className={`text-xl font-bold tracking-tight truncate group-hover:underline ${primaryText(
              darkMode
            )}`}
          >
            {activeOrder.counterpartyName}
          </h1>
          <ChevronRight className={`w-4 h-4 shrink-0 ${secondaryText(darkMode)}`} />
        </button>
        <StatusBadge
          status={activeOrder.status}
          label={activeOrder.statusLabel}
          darkMode={darkMode}
        />
      </div>

      {/* Current Order Position Card */}
      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div className="flex items-center justify-between">
          <span className={`text-[11px] font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            {t.currentOrderPosition}
          </span>
          <span className={`text-xs font-semibold tabular-nums ${secondaryText(darkMode)}`}>
            {deliveryPercent}% {t.fulfilled}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className={`rounded-2xl p-3 border ${subtleSurface(darkMode)}`}>
            <p className={`text-[11px] font-medium ${secondaryText(darkMode)}`}>{t.totalQty}</p>
            <p className={`text-lg font-extrabold tabular-nums mt-0.5 ${primaryText(darkMode)}`}>
              {activeOrder.quantity}
            </p>
            <p className={`text-[10px] ${secondaryText(darkMode)}`}>{activeOrder.unit}</p>
          </div>
          <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-3">
            <p className="text-[11px] text-emerald-600 dark:text-emerald-300 font-medium">
              {t.delivered}
            </p>
            <p className="text-lg font-extrabold tabular-nums text-emerald-600 dark:text-emerald-300 mt-0.5">
              {activeOrder.deliveredQty}
            </p>
            <p className="text-[10px] text-emerald-600/75 dark:text-emerald-300/75">
              {activeOrder.unit}
            </p>
          </div>
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3">
            <p className="text-[11px] text-amber-600 dark:text-amber-300 font-medium">
              {t.remaining}
            </p>
            <p className="text-lg font-extrabold tabular-nums text-amber-600 dark:text-amber-300 mt-0.5">
              {remainingQty}
            </p>
            <p className="text-[10px] text-amber-600/75 dark:text-amber-300/75">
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
          className={`rounded-2xl p-3.5 border flex items-center justify-between gap-2 ${subtleSurface(
            darkMode
          )}`}
        >
          <div>
            <p className={`text-[11px] font-medium ${secondaryText(darkMode)}`}>
              {t.outstandingAmount}
            </p>
            <p className={`text-lg font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(outstandingAmt)}
            </p>
          </div>
          <div className="text-right">
            <p className={`text-[11px] font-medium ${secondaryText(darkMode)}`}>{t.totalValue}</p>
            <p className={`text-sm font-bold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </p>
          </div>
        </div>

        {/* Next Action Banner */}
        <div
          className={`rounded-2xl p-3 flex items-start gap-2.5 border ${
            darkMode
              ? 'bg-[#5B5CE2]/15 border-[#5B5CE2]/30 text-[#E0E2FE]'
              : 'bg-[#EEF0FF]/70 border-[#DCE0FE] text-[#3E3FA8]'
          }`}
        >
          <Clock className="w-4 h-4 text-[#5B5CE2] shrink-0 mt-0.5" />
          <p className="text-xs font-semibold leading-relaxed">{activeOrder.nextActionText}</p>
        </div>
      </div>

      {/* Pending Change Proposal Card */}
      {activeOrder.pendingProposal && (
        <div
          className={`rounded-2xl p-4 border space-y-3 animate-fadeIn ${
            darkMode ? 'bg-amber-950/25 border-amber-500/30' : 'bg-amber-50/80 border-amber-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                darkMode ? 'text-amber-300' : 'text-amber-900'
              }`}
            >
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Change proposed by {activeOrder.pendingProposal.proposedBy}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200">
              {activeOrder.pendingProposal.status === 'countered'
                ? 'Awaiting counterparty'
                : 'Pending'}
            </span>
          </div>

          <div
            className={`rounded-xl p-3 border text-xs space-y-1 ${
              darkMode
                ? 'bg-[#151D2E] border-amber-500/20 text-[#F1F5F9]'
                : 'bg-white border-amber-200/70 text-[#172033]'
            }`}
          >
            <p className="font-bold">
              Quantity: {activeOrder.pendingProposal.oldValue} →{' '}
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

          {activeOrder.pendingProposal.status === 'pending' && showCounterBox && (
            <div className={`${surfaceCard(darkMode)} p-3 space-y-2`}>
              <label className={`block text-[11px] font-bold ${secondaryText(darkMode)}`}>
                Counter quantity ({activeOrder.unit})
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={counterQty}
                  onChange={(e) => setCounterQty(e.target.value)}
                  className={`flex-1 px-3 py-2 rounded-xl border text-sm font-bold tabular-nums focus:outline-none focus:border-[#5B5CE2] ${
                    darkMode
                      ? 'bg-[#1C263B] border-[#27334D] text-white'
                      : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#172033]'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleSendCounterProposal}
                  className="px-3.5 py-2 rounded-xl bg-[#5B5CE2] text-white text-xs font-bold"
                >
                  Send counter
                </button>
              </div>
            </div>
          )}

          {activeOrder.pendingProposal.status === 'pending' ? (
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handleAcceptProposal}
                className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition active:scale-95"
              >
                Accept change
              </button>
              <button
                type="button"
                onClick={() => {
                  setCounterQty(activeOrder.pendingProposal?.newValue ?? activeOrder.quantity);
                  setShowCounterBox((prev) => !prev);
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
                Reject
              </button>
            </div>
          ) : (
            <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              Waiting for {activeOrder.counterpartyName} to accept or counter your offer.
            </p>
          )}
        </div>
      )}

      {/* Primary Action Row */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => setShowDeliverySheet(true)}
          className="py-3.5 px-3.5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
        >
          <Truck className="w-4 h-4" />
          <span>{t.logDelivery}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowPaymentSheet(true)}
          className={`py-3.5 px-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 ${
            darkMode
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
          }`}
        >
          <CreditCard className="w-4 h-4 text-[#5B5CE2]" />
          <span>{t.recordPayment}</span>
        </button>
      </div>

      {/* Segmented Tabs */}
      <div
        className={`flex rounded-2xl p-1 border ${
          darkMode ? 'bg-[#151D2E] border-[#232D42]' : 'bg-[#EEF1F7] border-[#E6E9F2]'
        }`}
      >
        {(
          [
            { id: 'overview', label: 'Details & Proof' },
            { id: 'deliveries', label: 'Deliveries & Pay' },
            { id: 'history', label: 'History' },
          ] as { id: TrackingTabId; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTrackingTab(tab.id)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition ${
              trackingTab === tab.id
                ? darkMode
                  ? 'bg-[#1C263B] text-white shadow-2xs'
                  : 'bg-white text-[#172033] shadow-2xs'
                : secondaryText(darkMode)
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {trackingTab === 'overview' && (
        <div className="space-y-4">
          <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5 text-xs`}>
            <h3 className={`font-bold text-sm ${primaryText(darkMode)}`}>{t.orderDetails}</h3>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.product}</span>
              <span className={`font-semibold ${primaryText(darkMode)}`}>{activeOrder.product}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.rate}</span>
              <span className={`font-semibold tabular-nums ${primaryText(darkMode)}`}>
                {formatINR(activeOrder.rate)} {t.perBag}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.delivery}</span>
              <span className={`font-semibold ${primaryText(darkMode)}`}>
                {activeOrder.deliveryDate}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className={secondaryText(darkMode)}>{t.paymentTerms}</span>
              <span className={`font-semibold text-right ${primaryText(darkMode)}`}>
                {activeOrder.paymentTerms}
              </span>
            </div>
          </div>

          <div className={`${surfaceCard(darkMode)} p-4 space-y-3`}>
            <div className="flex items-center justify-between">
              <h3 className={`font-bold text-sm ${primaryText(darkMode)}`}>
                {t.evidenceAndAttachments}
              </h3>
              <button
                type="button"
                onClick={() => evidenceInputRef.current?.click()}
                className={`text-xs font-bold flex items-center gap-1 ${
                  darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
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
              <p className={`text-xs ${secondaryText(darkMode)}`}>
                No delivery photos or challans uploaded yet.
              </p>
            ) : (
              <div className="space-y-2">
                {activeOrder.evidence.map((ev) => (
                  <div
                    key={ev.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs ${subtleSurface(
                      darkMode
                    )}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCheck className="w-4 h-4 text-[#5B5CE2] shrink-0" />
                      <span className={`font-semibold truncate ${primaryText(darkMode)}`}>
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
            <h3 className={`font-bold text-sm ${primaryText(darkMode)}`}>{t.deliveryUpdates}</h3>
            {activeOrder.deliveries.length === 0 ? (
              <p className={`text-xs ${secondaryText(darkMode)}`}>No deliveries logged yet.</p>
            ) : (
              activeOrder.deliveries.map((d) => (
                <div
                  key={d.id}
                  className={`p-3 rounded-xl border flex items-start justify-between gap-2 ${subtleSurface(
                    darkMode
                  )}`}
                >
                  <div>
                    <p className={`text-xs font-bold ${primaryText(darkMode)}`}>
                      +{d.qty} {activeOrder.unit} delivered
                    </p>
                    <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>{d.note}</p>
                  </div>
                  <span className={`text-[11px] shrink-0 ${secondaryText(darkMode)}`}>{d.date}</span>
                </div>
              ))
            )}
          </div>

          <div className={`${surfaceCard(darkMode)} p-4 space-y-2.5`}>
            <h3 className={`font-bold text-sm ${primaryText(darkMode)}`}>{t.paymentStatus}</h3>
            <div className="flex justify-between text-xs">
              <span className={secondaryText(darkMode)}>{t.paid}</span>
              <span className="font-bold tabular-nums text-emerald-500">
                {formatINR(activeOrder.paidAmount)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className={secondaryText(darkMode)}>{t.outstandingAmount}</span>
              <span className="font-bold tabular-nums text-amber-500">
                {formatINR(outstandingAmt)}
              </span>
            </div>
            {activeOrder.payments.map((p) => (
              <div
                key={p.id}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${subtleSurface(
                  darkMode
                )}`}
              >
                <span className={`font-semibold tabular-nums ${primaryText(darkMode)}`}>
                  {formatINR(p.amount)} · {p.method}
                </span>
                <span className={`text-[11px] ${secondaryText(darkMode)}`}>{p.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {trackingTab === 'history' && (
        <div className={`${surfaceCard(darkMode)} p-4 space-y-3`}>
          <h3 className={`font-bold text-sm ${primaryText(darkMode)}`}>{t.agreementHistory}</h3>
          <div className="relative space-y-4 pl-1">
            {activeOrder.history.map((h, idx) => (
              <div key={h.id} className="relative flex items-start gap-3">
                {idx < activeOrder.history.length - 1 && (
                  <div
                    className={`absolute left-[13px] top-7 bottom-[-16px] w-px ${
                      darkMode ? 'bg-[#232D42]' : 'bg-[#E6E9F2]'
                    }`}
                  />
                )}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10 ${
                    h.immutable
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : darkMode
                      ? 'bg-[#1C263B] text-[#94A3B8]'
                      : 'bg-[#F3F5FA] text-[#718096]'
                  }`}
                >
                  {h.immutable ? (
                    <Lock className="w-3.5 h-3.5" />
                  ) : (
                    <History className="w-3.5 h-3.5" />
                  )}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className={`text-xs font-bold leading-snug ${primaryText(darkMode)}`}>
                    {h.title}
                  </p>
                  <p className={`text-[11px] mt-0.5 ${secondaryText(darkMode)}`}>
                    v{h.version} · {h.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
