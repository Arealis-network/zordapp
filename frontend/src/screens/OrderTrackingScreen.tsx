import React from 'react';
import {
  AlertCircle,
  ChevronLeft,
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
      <div className="flex items-center justify-between">
        <button
          onClick={() => goTab('home')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <p className="text-[11px] font-semibold text-slate-400">#{activeOrder.code}</p>
          <button
            onClick={() => openRelationship(activeOrder.counterpartyId)}
            className={`text-sm font-bold hover:underline flex items-center gap-1 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span>{activeOrder.counterpartyName}</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>
        <button
          onClick={() => setScreen('share')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-indigo-400 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-indigo-600 hover:bg-indigo-50'
          }`}
          title="Share order link"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Current Order Position Card */}
      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.currentOrderPosition}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
            }`}
          >
            <p className="text-[11px] text-slate-500 font-medium">{t.totalQty}</p>
            <p
              className={`text-lg font-extrabold mt-0.5 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {activeOrder.quantity}
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-500/10 p-3">
            <p className="text-[11px] text-emerald-500 font-medium">{t.delivered}</p>
            <p className="text-lg font-extrabold text-emerald-500 mt-0.5">
              {activeOrder.deliveredQty}
            </p>
          </div>
          <div className="rounded-2xl bg-amber-500/10 p-3">
            <p className="text-[11px] text-amber-500 font-medium">{t.remaining}</p>
            <p className="text-lg font-extrabold text-amber-500 mt-0.5">{remainingQty}</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div
            className={`w-full h-2 rounded-full overflow-hidden ${
              darkMode ? 'bg-slate-800' : 'bg-slate-100'
            }`}
          >
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${deliveryPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>
              {deliveryPercent}% {t.fulfilled}
            </span>
            <span>
              {t.totalValue}:{' '}
              <strong className={darkMode ? 'text-white' : 'text-slate-800'}>
                {formatINR(activeOrder.total)}
              </strong>
            </span>
          </div>
        </div>

        <div
          className={`rounded-2xl p-3.5 flex items-center justify-between ${
            darkMode ? 'bg-slate-800/80' : 'bg-slate-50'
          }`}
        >
          <div>
            <p className="text-[11px] font-medium text-slate-500">{t.outstandingAmount}</p>
            <p
              className={`text-lg font-extrabold ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {formatINR(outstandingAmt)}
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            {formatINR(activeOrder.paidAmount)} {t.paid}
          </span>
        </div>

        <div
          className={`rounded-2xl p-3 flex items-start gap-2.5 border ${
            darkMode
              ? 'bg-indigo-950/40 border-indigo-900/60 text-indigo-200'
              : 'bg-indigo-50/70 border-indigo-100 text-indigo-950'
          }`}
        >
          <Clock className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
          <p className="text-xs font-semibold leading-relaxed">{activeOrder.nextActionText}</p>
        </div>
      </div>

      {/* Pending Change Proposal Card */}
      {activeOrder.pendingProposal && (
        <div
          className={`rounded-3xl p-4 border space-y-3 shadow-xs animate-fadeIn ${
            darkMode
              ? 'bg-amber-950/35 border-amber-800/70'
              : 'bg-amber-50 border-amber-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                darkMode ? 'text-amber-300' : 'text-amber-900'
              }`}
            >
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Change proposed by {activeOrder.pendingProposal.proposedBy}
            </span>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900">
              {activeOrder.pendingProposal.status === 'countered'
                ? 'Awaiting counterparty'
                : 'Pending'}
            </span>
          </div>

          <div
            className={`rounded-2xl p-3 border text-xs space-y-1 ${
              darkMode
                ? 'bg-slate-900/90 border-amber-800/40 text-slate-200'
                : 'bg-white border-amber-200/60 text-slate-800'
            }`}
          >
            <p className="font-bold">
              Quantity: {activeOrder.pendingProposal.oldValue} →{' '}
              <span className="text-indigo-500">
                {activeOrder.pendingProposal.newValue} {activeOrder.unit}
              </span>
            </p>
            <p className="text-slate-500">
              New total: <strong>{formatINR(activeOrder.pendingProposal.newTotal)}</strong>
            </p>
            <p className="text-slate-500 italic">“{activeOrder.pendingProposal.reason}”</p>
          </div>

          {activeOrder.pendingProposal.status === 'pending' && showCounterBox && (
            <div
              className={`rounded-2xl p-3 border space-y-2 ${
                darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <label className="block text-[11px] font-bold text-slate-500">
                Counter quantity ({activeOrder.unit})
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={counterQty}
                  onChange={(e) => setCounterQty(e.target.value)}
                  className={`flex-1 px-3 py-2 rounded-xl border text-sm font-bold ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                />
                <button
                  type="button"
                  onClick={handleSendCounterProposal}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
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
                    ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                Counter
              </button>
              <button
                type="button"
                onClick={handleRejectProposal}
                className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition active:scale-95 ${
                  darkMode
                    ? 'bg-slate-900 hover:bg-rose-950/50 text-rose-400 border-rose-900/60'
                    : 'bg-white hover:bg-rose-50 text-rose-600 border-rose-200'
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

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => setShowDeliverySheet(true)}
          className="py-3 px-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95"
        >
          <Truck className="w-4 h-4" />
          <span>{t.logDelivery}</span>
        </button>
        <button
          type="button"
          onClick={() => setShowPaymentSheet(true)}
          className={`py-3 px-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-1.5 transition active:scale-95 ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          <CreditCard className="w-4 h-4 text-indigo-500" />
          <span>{t.recordPayment}</span>
        </button>
      </div>

      <div
        className={`flex rounded-2xl p-1 border ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100/90 border-slate-200/60'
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
                  ? 'bg-slate-800 text-white shadow-2xs'
                  : 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {trackingTab === 'overview' && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl p-4 border space-y-2.5 text-xs ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
            }`}
          >
            <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.orderDetails}
            </h3>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.product}</span>
              <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                {activeOrder.product}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.rate}</span>
              <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                {formatINR(activeOrder.rate)} {t.perBag}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.delivery}</span>
              <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                {activeOrder.deliveryDate}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t.paymentTerms}</span>
              <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
                {activeOrder.paymentTerms}
              </span>
            </div>
          </div>

          <div
            className={`rounded-2xl p-4 border space-y-3 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {t.evidenceAndAttachments}
              </h3>
              <button
                type="button"
                onClick={() => evidenceInputRef.current?.click()}
                className={`text-xs font-bold flex items-center gap-1 ${
                  darkMode ? 'text-indigo-400' : 'text-indigo-600'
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
              <p className="text-xs text-slate-400">
                No delivery photos or challans uploaded yet.
              </p>
            ) : (
              <div className="space-y-2">
                {activeOrder.evidence.map((ev) => (
                  <div
                    key={ev.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl text-xs ${
                      darkMode ? 'bg-slate-800/80' : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCheck className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span
                        className={`font-semibold truncate ${
                          darkMode ? 'text-slate-200' : 'text-slate-800'
                        }`}
                      >
                        {ev.name}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0 ml-2">{ev.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {trackingTab === 'deliveries' && (
        <div className="space-y-4">
          <div
            className={`rounded-2xl p-4 border space-y-2.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
            }`}
          >
            <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.deliveryUpdates}
            </h3>
            {activeOrder.deliveries.length === 0 ? (
              <p className="text-xs text-slate-400">No deliveries logged yet.</p>
            ) : (
              activeOrder.deliveries.map((d) => (
                <div
                  key={d.id}
                  className={`p-3 rounded-xl flex items-start justify-between gap-2 ${
                    darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-bold ${
                        darkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      +{d.qty} {activeOrder.unit} delivered
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{d.note}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{d.date}</span>
                </div>
              ))
            )}
          </div>

          <div
            className={`rounded-2xl p-4 border space-y-2.5 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
            }`}
          >
            <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.paymentStatus}
            </h3>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">{t.paid}</span>
              <span className="font-bold text-emerald-500">
                {formatINR(activeOrder.paidAmount)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">{t.outstandingAmount}</span>
              <span className="font-bold text-amber-500">{formatINR(outstandingAmt)}</span>
            </div>
            {activeOrder.payments.map((p) => (
              <div
                key={p.id}
                className={`p-2.5 rounded-xl flex items-center justify-between text-xs ${
                  darkMode ? 'bg-slate-800/80' : 'bg-slate-50'
                }`}
              >
                <span
                  className={`font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {formatINR(p.amount)} · {p.method}
                </span>
                <span className="text-[11px] text-slate-400">{p.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {trackingTab === 'history' && (
        <div
          className={`rounded-2xl p-4 border space-y-3 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
          }`}
        >
          <h3 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.agreementHistory}
          </h3>
          <div className="space-y-3">
            {activeOrder.history.map((h) => (
              <div key={h.id} className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    h.immutable
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : darkMode
                      ? 'bg-slate-800 text-slate-300'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {h.immutable ? <Lock className="w-3.5 h-3.5" /> : <History className="w-3.5 h-3.5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs font-bold ${
                      darkMode ? 'text-slate-100' : 'text-slate-900'
                    }`}
                  >
                    {h.title}
                  </p>
                  <p className="text-[11px] text-slate-400">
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
