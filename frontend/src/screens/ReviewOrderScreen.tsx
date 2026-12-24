import React, { useState } from 'react';
import { Check, Edit3, Lock } from 'lucide-react';
import {
  ConfirmDialog,
  ScreenHeader,
  primaryBtn,
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
} from '../components/ui/Primitives';
import { useZord } from '../store/ZordContext';
import { DraftOrder } from '../types/zord';
import { formatINR } from '../utils/formatters';

interface ReviewField {
  key: keyof Pick<DraftOrder, 'product' | 'quantity' | 'rate' | 'deliveryDate' | 'paymentTerms'>;
  label: string;
  value: string | number;
  prefix?: string;
  suffix?: string;
  type: 'text' | 'number';
}

export const ReviewOrderScreen: React.FC = () => {
  const {
    darkMode,
    t,
    setScreen,
    draftOrder,
    setDraftOrder,
    editingField,
    setEditingField,
    handleLockVersion,
  } = useZord();

  const [showLockConfirm, setShowLockConfirm] = useState(false);

  const computedTotal = Number(draftOrder.quantity || 0) * Number(draftOrder.rate || 0);

  const fields: ReviewField[] = [
    { key: 'product', label: t.product, value: draftOrder.product, type: 'text' },
    {
      key: 'quantity',
      label: t.quantity,
      value: draftOrder.quantity,
      suffix: draftOrder.unit,
      type: 'number',
    },
    {
      key: 'rate',
      label: t.rate,
      value: draftOrder.rate,
      prefix: '₹',
      suffix: t.perBag,
      type: 'number',
    },
    { key: 'deliveryDate', label: t.delivery, value: draftOrder.deliveryDate, type: 'text' },
    {
      key: 'paymentTerms',
      label: t.paymentTerms,
      value: draftOrder.paymentTerms,
      type: 'text',
    },
  ];

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('create')}
        backLabel={t.back}
        rightSlot={
          <span className="text-[13px] font-extrabold text-[#A8281A] dark:text-[#E87C6E]">
            {t.step2of3}
          </span>
        }
      />

      <div className="space-y-1.5">
        <h1 className={`text-[26px] leading-[1.16] font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.tapRowToTweak}</p>
      </div>

      {/* Lavender Context Strip */}
      <div className={`rounded-lg px-4 py-3 border ${subtleSurface(darkMode)}`}>
        <p className={`text-xs font-bold ${primaryText(darkMode)}`}>
          {t.orderWith}: {draftOrder.counterpartyName}
        </p>
      </div>

      {/* Ledger Table */}
      <div
        className={`divide-y ${
          darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
        }`}
      >
        {fields.map((f) => {
          const isEditing = editingField === f.key;
          return (
            <div key={f.key} className="py-3 flex items-center justify-between gap-3">
              <span className={`text-[13px] font-medium shrink-0 ${secondaryText(darkMode)}`}>
                {f.label}
              </span>

              {isEditing ? (
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <input
                    type={f.type}
                    autoFocus
                    value={f.value}
                    onChange={(e) =>
                      setDraftOrder((prev) => ({
                        ...prev,
                        [f.key]: f.type === 'number' ? Number(e.target.value) : e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setEditingField(null);
                    }}
                    className={`w-40 px-2.5 py-1 text-sm font-bold text-right border-2 border-[#282D86] rounded-md focus:outline-none ${
                      darkMode ? 'bg-[#1E2233] text-white' : 'bg-[#ECEEFF]/50 text-[#171A2B]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setEditingField(null)}
                    aria-label={t.done}
                    className="p-1.5 rounded-md bg-[#282D86] text-white hover:bg-[#1F236B] transition"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingField(f.key)}
                  className="flex items-center gap-2 text-right group"
                >
                  <span className={`text-[14px] font-extrabold tabular-nums ${primaryText(darkMode)}`}>
                    {f.prefix || ''}
                    {f.value}
                    {f.suffix ? ` ${f.suffix}` : ''}
                  </span>
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#282D86] transition-colors" />
                </button>
              )}
            </div>
          );
        })}

        {/* Bold Total Row with dark ink bottom rule */}
        <div
          className={`py-3.5 flex items-center justify-between border-b-2 ${
            darkMode ? 'border-[#F2F3F7]' : 'border-[#171A2B]'
          }`}
        >
          <span className={`text-[14px] font-extrabold ${primaryText(darkMode)}`}>
            {t.totalOrderValue}
          </span>
          <span className={`text-[20px] font-extrabold tabular-nums ${primaryText(darkMode)}`}>
            {formatINR(computedTotal)}
          </span>
        </div>
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="space-y-2.5 pt-2">
        <button
          type="button"
          onClick={() => {
            setEditingField(null);
            setShowLockConfirm(true);
          }}
          className={`w-full py-3.5 px-5 text-[14px] flex items-center justify-center gap-2 ${primaryBtn()}`}
        >
          <Lock className="w-4 h-4" />
          <span>{t.confirmAndLockBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setEditingField('quantity')}
          className={`w-full py-3.5 px-4 text-[14px] flex items-center justify-center gap-2 ${secondaryBtn(
            darkMode
          )}`}
        >
          <span>{t.makeChangesBtn}</span>
        </button>
      </div>

      <ConfirmDialog
        open={showLockConfirm}
        title={t.lockConfirmTitle}
        description={t.lockConfirmDesc}
        confirmLabel={t.confirmAndLockBtn}
        cancelLabel={t.cancel}
        onConfirm={() => {
          setShowLockConfirm(false);
          handleLockVersion();
        }}
        onCancel={() => setShowLockConfirm(false)}
        darkMode={darkMode}
        icon={<Lock className="w-5 h-5" />}
      />
    </div>
  );
};
