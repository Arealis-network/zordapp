import React from 'react';
import { Moon, Plus, Sun } from 'lucide-react';
import { ZordLogo } from '../components/common/ZordLogo';
import { useZord } from '../store/ZordContext';
import { Language } from '../types/zord';

export const HomeScreen: React.FC = () => {
  const {
    darkMode,
    setDarkMode,
    language,
    setLanguage,
    t,
    startNewOrder,
  } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between gap-2">
        <ZordLogo dark={darkMode} />

        <div className="flex items-center gap-1.5">
          <div
            className={`inline-flex items-center rounded-full p-0.5 border ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-300'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
            role="group"
            aria-label="Language switcher"
          >
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'hi', label: 'हिं' },
                { code: 'mr', label: 'म' },
              ] as { code: Language; label: string }[]
            ).map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition ${
                  language === lang.code
                    ? 'bg-indigo-600 text-white'
                    : darkMode
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Toggle dark mode"
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition active:scale-95 ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-amber-300 hover:bg-slate-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-sm space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
        }`}
      >
        <div className="space-y-1">
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkMode ? 'text-indigo-400' : 'text-indigo-600'
            }`}
          >
            Rahul Enterprises
          </p>
          <h1
            className={`text-[22px] leading-snug font-bold ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            {t.goodMorning}
          </h1>
        </div>

        <button
          onClick={() => startNewOrder('cp-abc')}
          className="w-full py-3.5 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-[15px] shadow-md shadow-indigo-600/20 flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>{t.createNewOrder}</span>
        </button>
      </div>
    </div>
  );
};
