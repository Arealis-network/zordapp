import React from 'react';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import {
  ScreenHeader,
  primaryText,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientConfirmScreen: React.FC = () => {
  const { darkMode, t, setScreen, activeOrder, handleRecipientAgree } = useZord();

  return (
    <div className="px-5 pt-4 pb-12 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('recipient_order')}
        rightSlot={
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
              darkMode
                ? 'bg-[#151D2E] border-[#232D42] text-[#94A3B8]'
                : 'bg-white border-[#E6E9F2] text-[#718096]'
            }`}
          >
            Version {activeOrder.version}
          </span>
        }
      />

      <div className="space-y-1.5">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>
          Confirming locks Version {activeOrder.version} as an agreed record between{' '}
          {activeOrder.buyerName} and {activeOrder.counterpartyName}.
        </p>
      </div>

      {/* Parties Identity Strip */}
      <div className={`rounded-2xl p-3.5 border grid grid-cols-2 gap-3 ${subtleSurface(darkMode)}`}>
        <div className="min-w-0">
          <p className={`text-[10px] font-semibold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            Buyer
          </p>
          <p className={`text-xs font-bold truncate mt-0.5 ${primaryText(darkMode)}`}>
            {activeOrder.buyerName}
          </p>
        </div>
        <div className="min-w-0">
          <p className={`text-[10px] font-semibold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            Recipient
          </p>
          <p className={`text-xs font-bold truncate mt-0.5 ${primaryText(darkMode)}`}>
            {activeOrder.counterpartyName}
          </p>
        </div>
      </div>

      {/* Commercial Terms Card */}
      <div className={`${surfaceCard(darkMode)} p-5 space-y-3 text-sm`}>
        <div className="flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.product}</span>
          <span className={`font-bold ${primaryText(darkMode)}`}>{activeOrder.product}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.quantity}</span>
          <span className={`font-bold tabular-nums ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {activeOrder.unit}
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
          <span className={`font-bold ${primaryText(darkMode)}`}>{activeOrder.deliveryDate}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.paymentTerms}</span>
          <span className={`font-bold text-right ${primaryText(darkMode)}`}>
            {activeOrder.paymentTerms}
          </span>
        </div>
        <div
          className={`flex justify-between items-center pt-3 border-t ${
            darkMode ? 'border-[#232D42]' : 'border-[#EEF1F7]'
          }`}
        >
          <span className={`font-bold ${primaryText(darkMode)}`}>{t.totalAmount}</span>
          <span
            className={`text-lg font-extrabold tabular-nums ${
              darkMode ? 'text-[#A5A6F6]' : 'text-[#5B5CE2]'
            }`}
          >
            {formatINR(activeOrder.total)}
          </span>
        </div>
      </div>

      {/* Plain-English Lock Explanation */}
      <div
        className={`rounded-2xl p-3.5 border flex items-start gap-2.5 text-xs leading-relaxed ${
          darkMode
            ? 'bg-[#151D2E] border-[#232D42] text-[#94A3B8]'
            : 'bg-[#EEF0FF]/55 border-[#DCE0FE] text-[#4B4CD4]'
        }`}
      >
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#5B5CE2]" />
        <span>
          Once accepted, neither side can silently edit these terms. Any future change creates a new
          version that both businesses must agree to.
        </span>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={handleRecipientAgree}
          className="w-full py-4 px-5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-[15px] shadow-sm shadow-[#5B5CE2]/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Check className="w-5 h-5" />
          <span>Yes, I agree & lock Version {activeOrder.version}</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('recipient_propose')}
          className={`w-full py-3.5 px-4 rounded-2xl border font-semibold text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
          }`}
        >
          <Lock className="w-3.5 h-3.5 text-[#5B5CE2]" />
          <span>Suggest a change instead</span>
        </button>
      </div>
    </div>
  );
};
