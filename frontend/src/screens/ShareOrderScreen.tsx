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
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../components/ui/Primitives';
import {
  localizeDeliveryDate,
  localizePaymentTerms,
  localizeProduct,
} from '../i18n/localizeData';
import { useZord } from '../store/ZordContext';
import { formatINR } from '../utils/formatters';

export const ShareOrderScreen: React.FC = () => {
  const {
    darkMode,
    language,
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
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => openOrderTracking(activeOrder.id)}
        backLabel={t.back}
        rightSlot={
          <button
            type="button"
            onClick={() => goTab('home')}
            className={`text-[13px] font-bold underline underline-offset-2 ${
              darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
            }`}
          >
            {t.done}
          </button>
        }
      />

      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
            {t.readyToShareTitle}
          </h1>
        </div>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>
          {t.readyToShareSubtitle}
        </p>
      </div>

      {/* Order & Security Summary Card */}
      <div className={`${surfaceCard(darkMode)} p-4 space-y-3.5`}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className={`text-[11px] font-semibold ${secondaryText(darkMode)}`}>
              {t.counterparty}
            </p>
            <h2 className={`text-base font-extrabold truncate mt-0.5 ${primaryText(darkMode)}`}>
              {activeOrder.counterpartyName}
            </h2>
          </div>
          <span className="text-sm font-extrabold text-[#A8281A] dark:text-[#E87C6E] shrink-0">
            #{activeOrder.code}
          </span>
        </div>

        <div className={`rounded-lg p-3.5 border space-y-1.5 ${subtleSurface(darkMode)}`}>
          <p className={`text-sm font-extrabold ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {localizeProduct(activeOrder.product, language)} @{' '}
            {formatINR(activeOrder.rate)}
          </p>
          <p className={`text-xs ${secondaryText(darkMode)}`}>
            {t.delivery} {localizeDeliveryDate(activeOrder.deliveryDate, language)} ·{' '}
            {localizePaymentTerms(activeOrder.paymentTerms, language)}
          </p>
          <div
            className={`pt-2 mt-2 border-t flex items-center justify-between ${
              darkMode ? 'border-[#2E344D]' : 'border-[#D9DCE6]'
            }`}
          >
            <span className={`text-xs font-semibold ${secondaryText(darkMode)}`}>{t.totalValue}</span>
            <span className={`text-base font-extrabold tabular-nums ${primaryText(darkMode)}`}>
              {formatINR(activeOrder.total)}
            </span>
          </div>
        </div>

        {/* No Account Needed Pill */}
        <div
          className={`rounded-lg px-3 py-2 border flex items-center gap-2 text-xs font-bold ${
            darkMode
              ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              : 'bg-[#EEF7F2] text-[#1E6B45] border-[#1E6B45]/25'
          }`}
        >
          <UserCheck className="w-4 h-4 shrink-0" />
          <span>{t.noAccountNeeded}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={activeOrder.shareLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-w-0 overflow-hidden rounded-lg p-3 border flex items-center gap-2 cursor-pointer transition ${
              darkMode
                ? 'bg-[#1E2233] border-[#2E344D] hover:border-[#7880E8]'
                : 'bg-white border-[#D9DCE6] hover:border-[#282D86]'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-bold truncate flex items-center gap-1 ${primaryText(darkMode)}`}>
                <span className="truncate">{t.protectedLink}</span>
                <ExternalLink className="w-3 h-3 text-[#282D86] dark:text-[#9BA1F7] shrink-0" />
              </p>
              <p className="text-[10px] text-[#282D86] dark:text-[#9BA1F7] underline truncate">
                {activeOrder.shareLink}
              </p>
            </div>
          </a>

          <div className={`min-w-0 overflow-hidden rounded-lg p-3 border flex items-center gap-2 ${surfaceCard(darkMode)}`}>
            <Phone className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7] shrink-0" />
            <div className="min-w-0 flex-1">
              <p className={`text-xs font-bold truncate ${primaryText(darkMode)}`}>
                {t.otpVerification}
              </p>
              <p className={`text-[10px] truncate ${secondaryText(darkMode)}`}>{t.requiredOnOpen}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Copy Link CTA */}
      <button
        type="button"
        onClick={() => handleCopyLink(activeOrder.shareLink)}
        className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${
          copiedLink
            ? 'rounded-lg bg-[#1E6B45] text-white font-bold transition'
            : primaryBtn()
        }`}
      >
        {copiedLink ? (
          <>
            <Check className="w-4 h-4" />
            <span>{t.copied}</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>{t.copySecureLink}</span>
          </>
        )}
      </button>

      {/* Secondary Share Channels */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className={`py-3 px-3 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
            darkMode
          )}`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>{t.shareWhatsApp}</span>
        </button>

        <button
          type="button"
          onClick={handleShareEmail}
          className={`py-3 px-3 text-xs flex items-center justify-center gap-1.5 ${secondaryBtn(
            darkMode
          )}`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>{t.shareEmail}</span>
        </button>
      </div>

      {/* Recipient Preview */}
      <button
        type="button"
        onClick={() => launchRecipientView(activeOrder.id)}
        className={`w-full py-2 text-xs font-bold underline underline-offset-2 flex items-center justify-center gap-1.5 ${
          darkMode ? 'text-[#9BA1F7]' : 'text-[#282D86]'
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
