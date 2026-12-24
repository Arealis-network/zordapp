import React from 'react';
import { ChevronRight, Languages, Moon, ShieldCheck, Sun } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import { primaryText, secondaryText, surfaceCard } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';
import { Language } from '../../types/zord';

export const ProfileTab: React.FC = () => {
  const { darkMode, setDarkMode, language, setLanguage, t, openRelationship } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-5 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.profileTab}
        </h1>
        <ZordLogo size="sm" dark={darkMode} />
      </div>

      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div className="flex items-center gap-3.5">
          <div
            className={`w-14 h-14 rounded-2xl font-extrabold text-lg flex items-center justify-center shrink-0 ${
              darkMode ? 'bg-[#5B5CE2] text-white' : 'bg-[#172033] text-white'
            }`}
          >
            RE
          </div>
          <div className="min-w-0">
            <h2 className={`text-lg font-bold truncate ${primaryText(darkMode)}`}>
              Rahul Enterprises
            </h2>
            <p className={`text-xs truncate ${secondaryText(darkMode)}`}>
              Rahul Sharma · Pune, Maharashtra
            </p>
            <span
              className={`inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                darkMode
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200/80'
              }`}
            >
              <ShieldCheck className="w-3 h-3" /> {t.verifiedBusiness}
            </span>
          </div>
        </div>

        <div
          className={`pt-3 border-t space-y-2 text-xs ${
            darkMode ? 'border-[#232D42]' : 'border-[#EEF1F7]'
          }`}
        >
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.phone}</span>
            <span className={`font-semibold ${primaryText(darkMode)}`}>+91 98230 11204</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.defaultPaymentTerms}</span>
            <span className={`font-semibold text-right ${primaryText(darkMode)}`}>
              Within 7 days of delivery
            </span>
          </div>
        </div>
      </div>

      <div className={`${surfaceCard(darkMode)} p-5 space-y-4`}>
        <div className="flex items-center gap-2">
          <Languages className={`w-4 h-4 ${darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'}`} />
          <h3 className={`text-sm font-bold ${primaryText(darkMode)}`}>
            {t.appearanceAndLanguage}
          </h3>
        </div>

        <div className="space-y-2">
          <p className={`text-xs font-medium ${secondaryText(darkMode)}`}>{t.languageLabel}</p>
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
                      ? 'bg-[#5B5CE2] text-white border-[#5B5CE2] shadow-xs'
                      : darkMode
                      ? 'bg-[#1C263B] text-[#F1F5F9] border-[#27334D] hover:bg-[#232F47]'
                      : 'bg-[#F8F9FC] text-[#172033] border-[#E6E9F2] hover:bg-[#EEF1F7]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <p className={`text-xs font-medium ${secondaryText(darkMode)}`}>{t.themeLabel}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-2 transition active:scale-95 ${
                !darkMode
                  ? 'bg-[#5B5CE2] text-white border-[#5B5CE2] shadow-xs'
                  : 'bg-[#1C263B] text-[#F1F5F9] border-[#27334D] hover:bg-[#232F47]'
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
                  ? 'bg-[#5B5CE2] text-white border-[#5B5CE2] shadow-xs'
                  : 'bg-[#F8F9FC] text-[#172033] border-[#E6E9F2] hover:bg-[#EEF1F7]'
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
          darkMode
            ? 'bg-[#5B5CE2]/15 border-[#5B5CE2]/30'
            : 'bg-[#EEF0FF]/70 border-[#DCE0FE]'
        }`}
      >
        <p className={`text-xs font-bold ${darkMode ? 'text-[#E0E2FE]' : 'text-[#3E3FA8]'}`}>
          {t.quickJumpTools}
        </p>
        <button
          type="button"
          onClick={() => openRelationship('cp-abc')}
          className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold border flex items-center justify-between transition ${
            darkMode
              ? 'bg-[#151D2E] text-[#F1F5F9] border-[#232D42] hover:bg-[#1C263B]'
              : 'bg-white text-[#172033] border-[#DCE0FE] hover:bg-[#F8F9FC]'
          }`}
        >
          <span>{t.openAbcHistory}</span>
          <ChevronRight className={`w-4 h-4 ${darkMode ? 'text-[#8B8CF8]' : 'text-[#5B5CE2]'}`} />
        </button>
      </div>
    </div>
  );
};
