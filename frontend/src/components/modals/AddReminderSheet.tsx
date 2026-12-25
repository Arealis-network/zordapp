import React, { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { primaryBtn, primaryText, secondaryBtn, secondaryText } from '../ui/Primitives';
import { localizeUnit } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { ReminderType } from '../../types/zord';

export const AddReminderSheet: React.FC = () => {
  const {
    showReminderSheet,
    setShowReminderSheet,
    darkMode,
    language,
    t,
    activeOrder,
    addReminder,
  } = useZord();

  const outstandingAmt = Math.max(0, activeOrder.total - activeOrder.paidAmount);
  const remainingQty = Math.max(0, activeOrder.quantity - activeOrder.deliveredQty);

  const [type, setType] = useState<ReminderType>('payment_pay');
  const [amount, setAmount] = useState<string>(String(outstandingAmt || activeOrder.total));
  const [qty, setQty] = useState<string>(String(remainingQty || activeOrder.quantity));
  const [dueDate, setDueDate] = useState<string>(t.dueTomorrow);
  const [note, setNote] = useState<string>('');

  useEffect(() => {
    if (!showReminderSheet) return;
    setAmount(String(outstandingAmt || activeOrder.total));
    setQty(String(remainingQty || activeOrder.quantity));
    setDueDate(t.dueTomorrow);
    setNote('');
  }, [showReminderSheet, outstandingAmt, remainingQty, activeOrder.total, activeOrder.quantity, t.dueTomorrow]);

  if (!showReminderSheet) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReminder({
      type,
      amount: type === 'supplier_delivery' ? undefined : Math.max(0, Number(amount) || 0),
      remainingQty: type === 'supplier_delivery' ? Math.max(1, Number(qty) || 1) : undefined,
      dueDate,
      note,
    });
  };

  return (
    <div
      className="absolute inset-0 bg-[#171A2B]/60 z-40 flex items-end justify-center animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full rounded-t-lg p-5 space-y-4 shadow-2xl border-t animate-sheetUp ${
          darkMode ? 'bg-[#161922] border-[#2A2F3F]' : 'bg-white border-[#D9DCE6]'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7]" />
            <h3 className={`text-base font-extrabold ${primaryText(darkMode)}`}>
              {t.setReminder}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setShowReminderSheet(false)}
            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          >
            <X className={`w-4 h-4 ${secondaryText(darkMode)}`} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Reminder Type */}
          <div className="space-y-1.5">
            <label className={`block text-xs font-bold ${secondaryText(darkMode)}`}>
              {t.reminderTypeLabel}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'payment_receive', label: t.reminderTypeReceive },
                  { id: 'payment_pay', label: t.reminderTypePay },
                  { id: 'supplier_delivery', label: t.reminderTypeDelivery },
                ] as { id: ReminderType; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setType(opt.id)}
                  className={`py-2 px-2 text-xs leading-tight ${
                    type === opt.id ? primaryBtn() : secondaryBtn(darkMode)
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Amount or Quantity */}
          {type === 'supplier_delivery' ? (
            <div>
              <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
                {t.remaining} ({localizeUnit(activeOrder.unit, language)})
              </label>
              <input
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm font-bold tabular-nums focus:outline-none focus:border-[#282D86] ${
                  darkMode
                    ? 'bg-[#1E2233] border-[#2E344D] text-white'
                    : 'bg-white border-[#D9DCE6] text-[#171A2B]'
                }`}
              />
            </div>
          ) : (
            <div>
              <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
                {t.amountRupees}
              </label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm font-bold tabular-nums focus:outline-none focus:border-[#282D86] ${
                  darkMode
                    ? 'bg-[#1E2233] border-[#2E344D] text-white'
                    : 'bg-white border-[#D9DCE6] text-[#171A2B]'
                }`}
              />
            </div>
          )}

          {/* Due Date Quick Pills */}
          <div className="space-y-1.5">
            <label className={`block text-xs font-bold ${secondaryText(darkMode)}`}>
              {t.dueWhenLabel}
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {[t.dueToday, t.dueTomorrow, t.dueIn3Days, t.dueNextWeek].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDueDate(d)}
                  className={`py-2 px-1.5 text-[11px] ${
                    dueDate === d ? primaryBtn() : secondaryBtn(darkMode)
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Note */}
          <div>
            <label className={`block text-xs font-bold mb-1.5 ${secondaryText(darkMode)}`}>
              {t.reminderNoteOptional}
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.reminderNotePlaceholder}
              className={`w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none focus:border-[#282D86] ${
                darkMode
                  ? 'bg-[#1E2233] border-[#2E344D] text-white'
                  : 'bg-white border-[#D9DCE6] text-[#171A2B]'
              }`}
            />
          </div>

          <button type="submit" className={`w-full py-3.5 text-sm ${primaryBtn()}`}>
            {t.saveReminder}
          </button>
        </form>
      </div>
    </div>
  );
};
