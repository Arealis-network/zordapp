import React from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  Mail,
  Phone,
  Share2,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  ScreenHeader,
  primaryText,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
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
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => openOrderTracking(activeOrder.id)}
        rightSlot={
          <button
            type="button"
            onClick={() => goTab('home')}
            className={`text-xs font-semibold px-2 py-1 rounded-lg transition ${
              darkMode ? 'text-[#94A3B8] hover:text-white' : 'text-[#718096] hover:text-[#172033]'
            }`}
          >
            {t.done}
          </button>
        }
      />

      <div className="space-y-1.5">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.readyToShareTitle}
        </h1>
        <p className={`text-sm leading-relaxed ${secondaryText(darkMode)}`}>
          {t.readyToShareSubtitle}
        </p>
      </div>

      {/* Order & Security Summary Card */}
      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${secondaryText(darkMode)}`}>
              {t.counterparty}
            </p>
            <h2 className={`text-lg font-bold truncate mt-0.5 ${primaryText(darkMode)}`}>
              {activeOrder.counterpartyName}
            </h2>
          </div>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full border shrink-0 ${
              darkMode
                ? 'bg-[#1C263B] border-[#27334D] text-[#94A3B8]'
                : 'bg-[#F8F9FC] border-[#E6E9F2] text-[#718096]'
            }`}
          >
            #{activeOrder.code}
          </span>
        </div>

        <div className={`rounded-2xl p-3.5 border space-y-1.5 ${subtleSurface(darkMode)}`}>
          <p className={`text-sm font-bold ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {activeOrder.product} @ {formatINR(activeOrder.rate)}
          </p>
          <p className={`text-xs ${secondaryText(darkMode)}`}>
            {t.delivery} {activeOrder.deliveryDate} · {activeOrder.paymentTerms}
          </p>
          <div
            className={`pt-2 mt-2 border-t flex items-center justify-between ${
              darkMode ? 'border-[#27334D]' : 'border-[#E6E9F2]'
            }`}
          >
            <span className={`text-xs font-medium ${secondaryText(darkMode)}`}>{t.totalValue}</span>
            <span className={`text-base font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>

        {/* No Account Needed Pill */}
        <div
          className={`rounded-xl px-3 py-2 flex items-center gap-2 text-xs font-semibold ${
            darkMode
              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
              : 'bg-emerald-50 text-emerald-800 border border-emerald-200/70'
          }`}
        >
          <UserCheck className="w-4 h-4 shrink-0" />
          <span>{t.noAccountNeeded}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={activeOrder.shareLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-w-0 overflow-hidden rounded-2xl p-3 border flex items-center gap-2.5 cursor-pointer transition ${
              darkMode
                ? 'bg-[#1C263B]/70 border-[#27334D] hover:border-[#5B5CE2]/60'
                : 'bg-[#F8F9FC] border-[#E6E9F2] hover:border-[#5B5CE2]/50 hover:bg-[#EEF0FF]/40'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#5B5CE2] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-bold truncate flex items-center gap-1 ${primaryText(darkMode)}`}>
                <span className="truncate">{t.protectedLink}</span>
                <ExternalLink className="w-3 h-3 text-[#5B5CE2] shrink-0" />
              </p>
              <p className="text-[10px] text-[#5B5CE2] underline truncate">
                {activeOrder.shareLink}
              </p>
            </div>
          </a>

          <div
            className={`min-w-0 overflow-hidden rounded-2xl p-3 border flex items-center gap-2.5 ${subtleSurface(darkMode)}`}
          >
            <Phone className="w-4 h-4 text-[#5B5CE2] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-bold truncate ${primaryText(darkMode)}`}>
                {t.otpVerification}
              </p>
              <p className={`text-[10px] truncate ${secondaryText(darkMode)}`}>Required on open</p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Copy Link CTA */}
      <button
        type="button"
        onClick={() => handleCopyLink(activeOrder.shareLink)}
        className={`w-full py-4 px-5 rounded-2xl text-white font-semibold text-[15px] shadow-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${
          copiedLink
            ? 'bg-emerald-600 shadow-emerald-600/20'
            : 'bg-[#5B5CE2] hover:bg-[#4B4CD4] shadow-[#5B5CE2]/20'
        }`}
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

      {/* Secondary Share Channels */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className={`py-3 px-4 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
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
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
          }`}
        >
          <Mail className="w-4 h-4 text-[#5B5CE2]" />
          <span>{t.shareEmail}</span>
        </button>
      </div>

      {/* Recipient Preview */}
      <button
        type="button"
        onClick={() => launchRecipientView(activeOrder.id)}
        className={`w-full py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
          darkMode ? 'text-[#8B8CF8] hover:text-white' : 'text-[#5B5CE2] hover:text-[#4B4CD4]'
        }`}
      >
        <Eye className="w-3.5 h-3.5" />
        <span>
          {t.simulateRecipient} {activeOrder.counterpartyName}
        </span>
      </button>
    </div>
  );
};
