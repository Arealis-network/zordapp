import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { OrderStatus } from '../../types/zord';

export const surfaceCard = (darkMode: boolean, interactive = false): string =>
  `rounded-2xl border transition-colors ${
    darkMode
      ? `bg-[#151D2E] border-[#232D42] ${interactive ? 'hover:bg-[#1A2438] active:scale-[0.99]' : ''}`
      : `bg-white border-[#E6E9F2] shadow-[0_1px_2px_rgba(23,32,51,0.03)] ${
          interactive ? 'hover:border-[#D4D9E8] hover:bg-[#FCFDFE] active:scale-[0.99]' : ''
        }`
  }`;

export const subtleSurface = (darkMode: boolean): string =>
  darkMode ? 'bg-[#1C263B] border-[#27334D]' : 'bg-[#F8F9FC] border-[#E6E9F2]';

export const primaryText = (darkMode: boolean): string =>
  darkMode ? 'text-[#F1F5F9]' : 'text-[#172033]';

export const secondaryText = (darkMode: boolean): string =>
  darkMode ? 'text-[#94A3B8]' : 'text-[#718096]';

interface ScreenHeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  rightSlot?: React.ReactNode;
  darkMode: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  backLabel = 'Back',
  rightSlot,
  darkMode,
}) => (
  <div className="flex items-center justify-between gap-3">
    {onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className={`w-10 h-10 rounded-full border flex items-center justify-center transition active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B5CE2] shrink-0 ${
          darkMode
            ? 'bg-[#151D2E] border-[#232D42] text-[#F1F5F9] hover:bg-[#1C263B]'
            : 'bg-white border-[#E6E9F2] text-[#172033] hover:bg-[#F8F9FC]'
        }`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
    ) : (
      <div className="w-10 shrink-0" />
    )}

    {(title || subtitle) && (
      <div className="text-center min-w-0 flex-1">
        {subtitle && (
          <p className={`text-[11px] font-semibold truncate ${secondaryText(darkMode)}`}>
            {subtitle}
          </p>
        )}
        {title && (
          <p className={`text-sm font-bold truncate ${primaryText(darkMode)}`}>{title}</p>
        )}
      </div>
    )}

    <div className="min-w-10 flex items-center justify-end shrink-0">{rightSlot}</div>
  </div>
);

interface StatusBadgeProps {
  status: OrderStatus;
  label: string;
  darkMode: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, darkMode }) => {
  const palette: Record<OrderStatus, string> = {
    change_proposed: darkMode
      ? 'bg-amber-500/15 text-amber-300 border-amber-500/25'
      : 'bg-amber-50 text-amber-800 border-amber-200/80',
    locked_pending_recipient: darkMode
      ? 'bg-[#5B5CE2]/20 text-[#A5A6F6] border-[#5B5CE2]/30'
      : 'bg-[#EEF0FF] text-[#4B4CD4] border-[#DCE0FE]',
    mutually_accepted: darkMode
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    in_delivery: darkMode
      ? 'bg-sky-500/15 text-sky-300 border-sky-500/25'
      : 'bg-sky-50 text-sky-700 border-sky-200/80',
    completed: darkMode
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${palette[status]}`}
    >
      {label}
    </span>
  );
};

interface ProgressBarProps {
  percent: number;
  darkMode: boolean;
  tone?: 'indigo' | 'emerald';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  darkMode,
  tone = 'indigo',
}) => {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div
      className={`w-full h-2 rounded-full overflow-hidden ${
        darkMode ? 'bg-[#232D42]' : 'bg-[#EEF1F7]'
      }`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          tone === 'emerald' ? 'bg-emerald-500' : 'bg-[#5B5CE2]'
        }`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  darkMode: boolean;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  darkMode,
  action,
}) => (
  <div
    className={`rounded-2xl border border-dashed p-6 text-center space-y-2.5 ${
      darkMode ? 'bg-[#151D2E]/60 border-[#232D42]' : 'bg-[#F8F9FC] border-[#DCE1EE]'
    }`}
  >
    <div
      className={`w-10 h-10 rounded-xl mx-auto flex items-center justify-center ${
        darkMode ? 'bg-[#1C263B] text-[#94A3B8]' : 'bg-white text-[#718096] border border-[#E6E9F2]'
      }`}
    >
      {icon}
    </div>
    <div className="space-y-1">
      <p className={`text-sm font-bold ${primaryText(darkMode)}`}>{title}</p>
      <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{description}</p>
    </div>
    {action && <div className="pt-1">{action}</div>}
  </div>
);

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  darkMode: boolean;
  icon?: React.ReactNode;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
  darkMode,
  icon,
}) => {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-50 flex items-end sm:items-center justify-center p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-[350px] rounded-3xl p-5 border shadow-2xl space-y-4 animate-sheetUp ${
          darkMode ? 'bg-[#151D2E] border-[#232D42]' : 'bg-white border-[#E6E9F2]'
        }`}
      >
        {icon && (
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
              darkMode ? 'bg-[#5B5CE2]/20 text-[#A5A6F6]' : 'bg-[#EEF0FF] text-[#5B5CE2]'
            }`}
          >
            {icon}
          </div>
        )}
        <div className="space-y-1.5">
          <h3 className={`text-base font-bold ${primaryText(darkMode)}`}>{title}</h3>
          <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{description}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className={`py-3 px-4 rounded-xl border text-xs font-semibold transition active:scale-[0.98] ${
              darkMode
                ? 'bg-[#1C263B] border-[#27334D] text-[#F1F5F9] hover:bg-[#232F47]'
                : 'bg-white border-[#E6E9F2] text-[#172033] hover:bg-[#F8F9FC]'
            }`}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="py-3 px-4 rounded-xl bg-[#5B5CE2] hover:bg-[#4B4CD4] text-white text-xs font-semibold shadow-sm transition active:scale-[0.98]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
