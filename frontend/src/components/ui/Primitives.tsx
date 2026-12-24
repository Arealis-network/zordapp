import React from 'react';
import { OrderStatus, TranslationDictionary } from '../../types/zord';

export const getLocalizedStatusLabel = (
  status: OrderStatus,
  t: TranslationDictionary
): string => {
  switch (status) {
    case 'locked_pending_recipient':
      return t.statusAwaitingConfirmation;
    case 'mutually_accepted':
      return t.statusConfirmed;
    case 'in_delivery':
      return t.statusInDelivery;
    case 'change_proposed':
      return t.statusChangeProposed;
    case 'completed':
      return t.statusCompleted;
    default:
      return t.statusConfirmed;
  }
};

export const surfaceCard = (darkMode: boolean, interactive = false): string =>
  `rounded-lg border transition-colors ${
    darkMode
      ? `bg-[#161922] border-[#2A2F3F] ${interactive ? 'hover:bg-[#1D212D] active:scale-[0.99]' : ''}`
      : `bg-white border-[#D9DCE6] ${
          interactive ? 'hover:border-[#282D86]/50 hover:bg-[#FAFBFD] active:scale-[0.99]' : ''
        }`
  }`;

export const subtleSurface = (darkMode: boolean): string =>
  darkMode ? 'bg-[#1E2233] border-[#2E344D]' : 'bg-[#ECEEFF] border-[#DCE0F9]';

export const primaryText = (darkMode: boolean): string =>
  darkMode ? 'text-[#F2F3F7]' : 'text-[#171A2B]';

export const secondaryText = (darkMode: boolean): string =>
  darkMode ? 'text-[#9DA3B8]' : 'text-[#5B6073]';

export const primaryBtn = (): string =>
  'bg-[#282D86] hover:bg-[#1F236B] text-white font-bold rounded-lg transition active:scale-[0.99]';

export const secondaryBtn = (darkMode: boolean): string =>
  `border font-bold rounded-lg transition active:scale-[0.99] ${
    darkMode
      ? 'bg-[#161922] border-[#7880E8] text-[#9BA1F7] hover:bg-[#1E2233]'
      : 'bg-white border-[#282D86] text-[#282D86] hover:bg-[#ECEEFF]/50'
  }`;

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
  <div
    className={`pb-3 border-b border-dotted flex items-center justify-between gap-3 ${
      darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
    }`}
  >
    {onBack ? (
      <button
        type="button"
        onClick={onBack}
        className={`text-[13px] font-bold underline underline-offset-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#282D86] rounded-sm ${
          darkMode ? 'text-[#9BA1F7] hover:text-white' : 'text-[#282D86] hover:text-[#1F236B]'
        }`}
      >
        {backLabel}
      </button>
    ) : (
      <div className="min-w-8" />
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

    <div className="flex items-center justify-end shrink-0">{rightSlot}</div>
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
      ? 'text-[#E87C6E] border-[#E87C6E]/40 bg-[#E87C6E]/10'
      : 'text-[#A8281A] border-[#A8281A]/35 bg-[#FDF2F0]',
    locked_pending_recipient: darkMode
      ? 'text-[#9BA1F7] border-[#7880E8]/40 bg-[#282D86]/30'
      : 'text-[#282D86] border-[#282D86]/30 bg-[#ECEEFF]',
    mutually_accepted: darkMode
      ? 'text-emerald-300 border-emerald-500/35 bg-emerald-500/10'
      : 'text-[#1E6B45] border-[#1E6B45]/30 bg-[#EEF7F2]',
    in_delivery: darkMode
      ? 'text-[#9BA1F7] border-[#7880E8]/40 bg-[#282D86]/30'
      : 'text-[#282D86] border-[#282D86]/30 bg-[#ECEEFF]',
    completed: darkMode
      ? 'text-emerald-300 border-emerald-500/35 bg-emerald-500/10'
      : 'text-[#1E6B45] border-[#1E6B45]/30 bg-[#EEF7F2]',
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border ${palette[status]}`}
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
      className={`w-full h-1.5 rounded-full overflow-hidden ${
        darkMode ? 'bg-[#262B3D]' : 'bg-[#ECEEFF]'
      }`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${
          tone === 'emerald' ? 'bg-[#1E6B45]' : 'bg-[#282D86]'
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
    className={`rounded-lg border p-5 text-center space-y-2 ${
      darkMode ? 'bg-[#161922] border-[#2A2F3F]' : 'bg-[#ECEEFF]/50 border-[#D9DCE6]'
    }`}
  >
    <div
      className={`w-9 h-9 rounded-lg mx-auto flex items-center justify-center ${
        darkMode ? 'bg-[#1E2233] text-[#9DA3B8]' : 'bg-white text-[#282D86] border border-[#D9DCE6]'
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
      className="absolute inset-0 bg-[#171A2B]/60 z-50 flex items-end sm:items-center justify-center p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-[350px] rounded-lg p-5 border shadow-xl space-y-4 animate-sheetUp ${
          darkMode ? 'bg-[#161922] border-[#2A2F3F]' : 'bg-white border-[#D9DCE6]'
        }`}
      >
        {icon && (
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              darkMode ? 'bg-[#282D86]/30 text-[#9BA1F7]' : 'bg-[#ECEEFF] text-[#282D86]'
            }`}
          >
            {icon}
          </div>
        )}
        <div className="space-y-1.5">
          <h3 className={`text-base font-extrabold ${primaryText(darkMode)}`}>{title}</h3>
          <p className={`text-xs leading-relaxed ${secondaryText(darkMode)}`}>{description}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className={`py-3 px-4 text-xs ${secondaryBtn(darkMode)}`}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`py-3 px-4 text-xs ${primaryBtn()}`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
