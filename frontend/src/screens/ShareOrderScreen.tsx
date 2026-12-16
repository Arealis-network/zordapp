import React from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Copy,
  ExternalLink,
  Lock,
  Mail,
  Phone,
  Share2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useZord } from '../store/ZordContext';
import { formatINR } from '../utils/formatters';

export const ShareOrderScreen: React.FC = () => {
  const {
    darkMode,
    t,
    activeOrder,
    openOrderTracking,
    goTab,
    copiedLink,
    handleCopyLink,
    handleShareWhatsApp,
    handleShareEmail,
    launchRecipientView,
  } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <button
          onClick={() => openOrderTracking(activeOrder.id)}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200/80">
          <Lock className="w-3.5 h-3.5" /> Version {activeOrder.lockedVersion}{' '}
          {t.versionLockedBadge}
        </span>
        <button
          onClick={() => goTab('home')}
          className="text-xs font-semibold text-slate-400 hover:text-slate-600"
        >
          Done
        </button>
      </div>

      <div className="space-y-1">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.readyToShareTitle}
        </h1>
        <p className="text-sm text-slate-500">{t.readyToShareSubtitle}</p>
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.counterparty}
            </p>
            <h2
              className={`text-lg font-bold mt-0.5 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {activeOrder.counterpartyName}
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-400">#{activeOrder.code}</span>
        </div>

        <div
          className={`rounded-2xl p-3.5 space-y-1.5 ${
            darkMode ? 'bg-slate-800/80' : 'bg-[#FAF9F6]'
          }`}
        >
          <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {activeOrder.quantity} {activeOrder.product} @ {formatINR(activeOrder.rate)}
          </p>
          <p className="text-xs text-slate-500">
            {t.delivery} {activeOrder.deliveryDate} · {activeOrder.paymentTerms}
          </p>
          <div
            className={`pt-2 border-t flex items-center justify-between ${
              darkMode ? 'border-slate-700' : 'border-slate-200/70'
            }`}
          >
            <span className="text-xs font-medium text-slate-500">{t.totalValue}</span>
            <span
              className={`text-base font-extrabold ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <a
            href={activeOrder.shareLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-w-0 overflow-hidden rounded-2xl p-3 border flex items-center gap-2.5 cursor-pointer transition ${
              darkMode
                ? 'bg-slate-800/50 border-slate-800 hover:border-indigo-500/50 hover:bg-slate-800'
                : 'bg-slate-50/90 border-slate-200/70 hover:border-indigo-300 hover:bg-indigo-50/40'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-indigo-500 shrink-0" />
            <div className="min-w-0 flex-1">
              <p
                className={`text-xs font-bold truncate flex items-center gap-1 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                <span className="truncate">{t.protectedLink}</span>
                <ExternalLink className="w-3 h-3 text-indigo-500 shrink-0" />
              </p>
              <p className="text-[10px] text-indigo-500 underline truncate">
                {activeOrder.shareLink}
              </p>
            </div>
          </a>

          <div
            className={`min-w-0 overflow-hidden rounded-2xl p-3 border flex items-center gap-2.5 ${
              darkMode ? 'bg-slate-800/50 border-slate-800' : 'bg-slate-50/90 border-slate-200/70'
            }`}
          >
            <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                {t.otpVerification}
              </p>
              <p className="text-[10px] text-slate-500 truncate">Required on open</p>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleCopyLink(activeOrder.shareLink)}
        className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
      >
        {copiedLink ? (
          <>
            <Check className="w-5 h-5" />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>{t.copySecureLink}</span>
          </>
        )}
      </button>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className={`py-3 px-4 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          <Share2 className="w-4 h-4 text-emerald-500" />
          <span>{t.shareWhatsApp}</span>
        </button>

        <button
          type="button"
          onClick={handleShareEmail}
          className={`py-3 px-4 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
          }`}
        >
          <Mail className="w-4 h-4 text-indigo-500" />
          <span>{t.shareEmail}</span>
        </button>
      </div>

      <div
        className={`rounded-2xl p-4 border space-y-2.5 ${
          darkMode ? 'bg-indigo-950/40 border-indigo-900/60' : 'bg-indigo-50/80 border-indigo-100'
        }`}
      >
        <div className="flex items-center justify-between">
          <span
            className={`text-xs font-bold flex items-center gap-1.5 ${
              darkMode ? 'text-indigo-200' : 'text-indigo-950'
            }`}
          >
            <Smartphone className="w-4 h-4 text-indigo-500" />
            {t.simulateRecipient} {activeOrder.counterpartyName}
          </span>
        </div>
        <button
          type="button"
          onClick={() => launchRecipientView(activeOrder.id)}
          className={`w-full py-3 px-4 rounded-xl font-bold text-xs shadow-2xs flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-indigo-800/70'
              : 'bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200'
          }`}
        >
          <span>Open Recipient Experience (OTP)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
