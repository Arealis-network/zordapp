import React from 'react';
import { ChevronRight, Languages, Moon, ShieldCheck, Sun } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { useZord } from '../../store/ZordContext';
import { Language } from '../../types/zord';

export const ProfileTab: React.FC = () => {
  const {
    darkMode,
    setDarkMode,
    language,
    setLanguage,
    t,
    openRelationship,
    launchRecipientView,
  } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.profileTab}
        </h1>
        <ZordLogo size="sm" dark={darkMode} />
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={`w-14 h-14 rounded-2xl font-extrabold text-lg flex items-center justify-center ${
              darkMode ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
            }`}
          >
            RE
          </div>
          <div>
            <h2 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Rahul Enterprises
            </h2>
            <p className="text-xs text-slate-500">Rahul Sharma · Pune, Maharashtra</p>
            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
              <ShieldCheck className="w-3 h-3" /> {t.verifiedBusiness}
            </span>
          </div>
        </div>

        <div
          className={`pt-3 border-t space-y-2 text-xs ${
            darkMode ? 'border-slate-800' : 'border-slate-100'
          }`}
        >
          <div className="flex justify-between">
            <span className="text-slate-500">{t.phone}</span>
            <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
              +91 98230 11204
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">{t.defaultPaymentTerms}</span>
            <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-900'}`}>
              Within 7 days of delivery
            </span>
          </div>
        </div>
      </div>

      <div
        className={`rounded-3xl p-5 border shadow-xs space-y-4 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/90'
        }`}
      >
        <div className="flex items-center gap-2">
          <Languages
            className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
          />
          <h3 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.appearanceAndLanguage}
          </h3>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-500">{t.languageLabel}</p>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'mr', label: 'मराठी' },
              ] as { id: Language; label: string }[]
            ).map((option) => {
              const active = language === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setLanguage(option.id)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition active:scale-95 ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : darkMode
                      ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <p className="text-xs font-medium text-slate-500">{t.themeLabel}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition active:scale-95 ${
                !darkMode
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{t.lightMode}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(true)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition active:scale-95 ${
                darkMode
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>{t.darkMode}</span>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`rounded-2xl p-4 border space-y-3 ${
          darkMode ? 'bg-indigo-950/40 border-indigo-900/60' : 'bg-indigo-50/70 border-indigo-100'
        }`}
      >
        <p
          className={`text-xs font-bold ${
            darkMode ? 'text-indigo-200' : 'text-indigo-950'
          }`}
        >
          {t.quickJumpTools}
        </p>
        <div className="space-y-2">
          <button
            onClick={() => openRelationship('cp-abc')}
            className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold border flex items-center justify-between transition ${
              darkMode
                ? 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
                : 'bg-white text-slate-800 border-indigo-100 hover:bg-indigo-50/50'
            }`}
          >
            <span>{t.openAbcHistory}</span>
            <ChevronRight
              className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
            />
          </button>
          <button
            onClick={() => launchRecipientView('ord-101')}
            className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold border flex items-center justify-between transition ${
              darkMode
                ? 'bg-slate-900 text-slate-200 border-slate-800 hover:bg-slate-800'
                : 'bg-white text-slate-800 border-indigo-100 hover:bg-indigo-50/50'
            }`}
          >
            <span>{t.openRecipientFlow}</span>
            <ChevronRight
              className={`w-4 h-4 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
