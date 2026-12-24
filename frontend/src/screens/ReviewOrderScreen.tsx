import React, { useState } from 'react';
import { Check, Edit3, Lock } from 'lucide-react';
import {
  ConfirmDialog,
  ScreenHeader,
  primaryText,
  secondaryText,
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
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <ScreenHeader
        darkMode={darkMode}
        onBack={() => setScreen('create')}
        rightSlot={
          <span className={`text-xs font-semibold ${secondaryText(darkMode)}`}>{t.step2of3}</span>
        }
      />

      <div className="space-y-1">
        <p
          className={`text-xs font-bold uppercase tracking-wider ${
            darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'
          }`}
        >
          {t.orderWith} {draftOrder.counterpartyName}
        </p>
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.tapRowToTweak}</p>
      </div>

      <div
        className={`rounded-3xl border divide-y overflow-hidden ${
          darkMode
            ? 'bg-[#151D2E] border-[#232D42] divide-[#232D42]'
            : 'bg-white border-[#E6E9F2] divide-[#EEF1F7] shadow-[0_1px_2px_rgba(23,32,51,0.03)]'
        }`}
      >
        {fields.map((f) => {
          const isEditing = editingField === f.key;
          return (
            <div key={f.key} className="px-4 py-3.5 flex items-center justify-between gap-3">
              <span className={`text-xs font-medium shrink-0 ${secondaryText(darkMode)}`}>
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
                    className={`w-40 px-2.5 py-1.5 text-sm font-bold text-right border-2 border-[#5B5CE2] rounded-xl focus:outline-none ${
                      darkMode ? 'bg-[#1C263B] text-white' : 'bg-[#EEF0FF]/40 text-[#172033]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setEditingField(null)}
                    aria-label={t.done}
                    className="p-2 rounded-xl bg-[#5B5CE2] text-white hover:bg-[#4B4CD4] transition"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingField(f.key)}
                  className={`flex items-center gap-2 text-right group rounded-xl px-2.5 py-1.5 -mr-2 transition ${
                    darkMode ? 'hover:bg-[#1C263B]' : 'hover:bg-[#F8F9FC]'
                  }`}
                >
                  <span className={`text-sm font-bold tabular-nums ${primaryText(darkMode)}`}>
                    {f.prefix || ''}
                    {f.value}
                    {f.suffix ? ` ${f.suffix}` : ''}
                  </span>
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#5B5CE2] transition-colors" />
                </button>
              )}
            </div>
          );
        })}

        <div
          className={`px-4 py-4 flex items-center justify-between ${
            darkMode ? 'bg-[#5B5CE2]/15' : 'bg-[#EEF0FF]/70'
          }`}
        >
          <span
            className={`text-sm font-bold ${
              darkMode ? 'text-[#E0E2FE]' : 'text-[#172033]'
            }`}
          >
            {t.totalOrderValue}
          </span>
          <span
            className={`text-xl font-extrabold tabular-nums ${
              darkMode ? 'text-[#A5A6F6]' : 'text-[#5B5CE2]'
            }`}
          >
            {formatINR(computedTotal)}
          </span>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={() => {
            setEditingField(null);
            setShowLockConfirm(true);
          }}
          className="w-full py-4 px-5 rounded-2xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white font-semibold text-[15px] shadow-sm shadow-[#5B5CE2]/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Lock className="w-4 h-4" />
          <span>{t.confirmAndLockBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setEditingField('quantity')}
          className={`w-full py-3 px-4 rounded-2xl border font-semibold text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-[#151D2E] hover:bg-[#1C263B] text-[#F1F5F9] border-[#232D42]'
              : 'bg-white hover:bg-[#F8F9FC] text-[#172033] border-[#E6E9F2]'
          }`}
        >
          <Edit3 className="w-4 h-4" />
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
