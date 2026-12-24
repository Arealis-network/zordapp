import React from 'react';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import {
  ScreenHeader,
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
} from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { formatINR } from '../../utils/formatters';

export const RecipientConfirmScreen: React.FC = () => {
  const { darkMode, t, setScreen, activeOrder, handleRecipientAgree } = useZord();

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('recipient_order')}
        backLabel="Back"
        rightSlot={
          <span className="text-[14px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
            #{activeOrder.code} · v{activeOrder.version}
          </span>
        }
      />

      <div className="space-y-1.5">
        <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>
          Confirming locks Version {activeOrder.version} as an agreed record between{' '}
          {activeOrder.buyerName} and {activeOrder.counterpartyName}.
        </p>
      </div>

      {/* Parties Identity Strip */}
      <div className={`rounded-lg p-3.5 border grid grid-cols-2 gap-3 ${subtleSurface(darkMode)}`}>
        <div className="min-w-0">
          <p className={`text-[10px] font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            Buyer
          </p>
          <p className={`text-xs font-extrabold truncate mt-0.5 ${primaryText(darkMode)}`}>
            {activeOrder.buyerName}
          </p>
        </div>
        <div className="min-w-0">
          <p className={`text-[10px] font-bold uppercase tracking-wider ${secondaryText(darkMode)}`}>
            Recipient
          </p>
          <p className={`text-xs font-extrabold truncate mt-0.5 ${primaryText(darkMode)}`}>
            {activeOrder.counterpartyName}
          </p>
        </div>
      </div>

      {/* Commercial Terms Ledger */}
      <div
        className={`divide-y text-[13px] ${
          darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
        }`}
      >
        <div className="py-3 flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.product}</span>
          <span className={`font-extrabold ${primaryText(darkMode)}`}>{activeOrder.product}</span>
        </div>
        <div className="py-3 flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.quantity}</span>
          <span className={`font-extrabold tabular-nums ${primaryText(darkMode)}`}>
            {activeOrder.quantity} {activeOrder.unit}
          </span>
        </div>
        <div className="py-3 flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.rate}</span>
          <span className={`font-extrabold tabular-nums ${primaryText(darkMode)}`}>
            {formatINR(activeOrder.rate)} {t.perBag}
          </span>
        </div>
        <div className="py-3 flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.delivery}</span>
          <span className={`font-extrabold ${primaryText(darkMode)}`}>{activeOrder.deliveryDate}</span>
        </div>
        <div className="py-3 flex justify-between gap-2">
          <span className={secondaryText(darkMode)}>{t.paymentTerms}</span>
          <span className={`font-extrabold text-right ${primaryText(darkMode)}`}>
            {activeOrder.paymentTerms}
          </span>
        </div>
        <div
          className={`py-3.5 flex justify-between items-center border-b-2 ${
            darkMode ? 'border-[#F2F3F7]' : 'border-[#171A2B]'
          }`}
        >
          <span className={`font-extrabold text-[14px] ${primaryText(darkMode)}`}>{t.totalAmount}</span>
          <span className={`text-[20px] font-extrabold tabular-nums ${primaryText(darkMode)}`}>
            {formatINR(activeOrder.total)}
          </span>
        </div>
      </div>

      {/* Plain-English Lock Explanation */}
      <div
        className={`rounded-lg p-3.5 border flex items-start gap-2.5 text-xs leading-relaxed ${subtleSurface(
          darkMode
        )}`}
      >
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#282D86] dark:text-[#9BA1F7]" />
        <span className={primaryText(darkMode)}>
          Once accepted, neither side can silently edit these terms. Any future change creates a new
          version that both businesses must agree to.
        </span>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={handleRecipientAgree}
          className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${primaryBtn()}`}
        >
          <Check className="w-4 h-4" />
          <span>Yes, I agree & lock Version {activeOrder.version}</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('recipient_propose')}
          className={`w-full py-3.5 px-4 text-[14px] flex items-center justify-center gap-2 ${secondaryBtn(
            darkMode
          )}`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Suggest a change instead</span>
        </button>
      </div>
    </div>
  );
};
