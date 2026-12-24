import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useZord } from '../../store/ZordContext';

export const Toast: React.FC = () => {
  const { toast } = useZord();

  if (!toast) return null;

  const toneClasses =
    toast.tone === 'success'
      ? 'bg-emerald-600 text-white'
      : toast.tone === 'indigo'
      ? 'bg-[#5B5CE2] text-white'
      : 'bg-[#172033] text-white';

  return (
    <div
      role="status"
      aria-live="polite"
      className="absolute bottom-22 left-4 right-4 z-50 flex justify-center pointer-events-none animate-fadeIn"
    >
      <div
        className={`px-4 py-2.5 rounded-2xl shadow-lg text-xs font-semibold flex items-center gap-2 max-w-[350px] ${toneClasses}`}
      >
        {toast.tone === 'indigo' ? (
          <Info className="w-4 h-4 shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 shrink-0" />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
