import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useZord } from '../../store/ZordContext';

export const Toast: React.FC = () => {
  const { toast } = useZord();

  if (!toast) return null;

  return (
    <div className="absolute bottom-20 left-4 right-4 z-50 flex justify-center pointer-events-none animate-fadeIn">
      <div
        className={`px-4 py-2.5 rounded-2xl shadow-lg text-xs font-bold flex items-center gap-2 max-w-[350px] ${
          toast.tone === 'success'
            ? 'bg-emerald-600 text-white'
            : toast.tone === 'indigo'
            ? 'bg-indigo-600 text-white'
            : 'bg-slate-900 text-white'
        }`}
      >
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
};
