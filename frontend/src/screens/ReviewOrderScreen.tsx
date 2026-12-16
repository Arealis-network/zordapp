import React from 'react';
import { ChevronLeft, Edit3, Lock } from 'lucide-react';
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
      <div className="flex items-center justify-between">
        <button
          onClick={() => setScreen('create')}
          className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition ${
            darkMode
              ? 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-xs font-semibold text-slate-400">{t.step2of3}</span>
        <div className="w-10" />
      </div>

      <div className="space-y-1">
        <p
          className={`text-xs font-bold uppercase tracking-wider ${
            darkMode ? 'text-indigo-400' : 'text-indigo-600'
          }`}
        >
          {t.orderWith} {draftOrder.counterpartyName}
        </p>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.doesEverythingLookRight}
        </h1>
        <p className="text-xs text-slate-500">{t.tapRowToTweak}</p>
      </div>

      <div
        className={`rounded-3xl border shadow-xs divide-y overflow-hidden ${
          darkMode
            ? 'bg-slate-900 border-slate-800 divide-slate-800'
            : 'bg-white border-slate-200/90 divide-slate-100'
        }`}
      >
        {fields.map((f) => {
          const isEditing = editingField === f.key;
          return (
            <div key={f.key} className="p-4 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500 shrink-0">{f.label}</span>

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
                    className={`w-36 px-2.5 py-1.5 text-sm font-bold text-right border-2 border-indigo-600 rounded-xl focus:outline-none ${
                      darkMode ? 'bg-slate-800 text-white' : 'bg-indigo-50/40 text-slate-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setEditingField(null)}
                    className="px-2.5 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditingField(f.key)}
                  className={`flex items-center gap-2 text-right group rounded-xl px-2 py-1 -mr-2 transition ${
                    darkMode ? 'hover:bg-slate-800' : 'hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`text-sm font-bold ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {f.prefix || ''}
                    {f.value}
                    {f.suffix ? ` ${f.suffix}` : ''}
                  </span>
                  <Edit3 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500" />
                </button>
              )}
            </div>
          );
        })}

        <div
          className={`p-4 flex items-center justify-between ${
            darkMode ? 'bg-indigo-950/40' : 'bg-indigo-50/50'
          }`}
        >
          <span
            className={`text-sm font-bold ${
              darkMode ? 'text-indigo-200' : 'text-slate-900'
            }`}
          >
            {t.totalOrderValue}
          </span>
          <span
            className={`text-xl font-extrabold ${
              darkMode ? 'text-indigo-300' : 'text-indigo-700'
            }`}
          >
            {formatINR(computedTotal)}
          </span>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={handleLockVersion}
          className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Lock className="w-4 h-4" />
          <span>{t.lockVersionBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => setEditingField('quantity')}
          className={`w-full py-3 px-4 rounded-2xl border font-semibold text-sm flex items-center justify-center gap-2 transition active:scale-[0.98] ${
            darkMode
              ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
              : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>{t.makeChangesBtn}</span>
        </button>
      </div>
    </div>
  );
};
