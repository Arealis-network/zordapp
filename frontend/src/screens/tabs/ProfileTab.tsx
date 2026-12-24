import React from 'react';
import { ChevronRight, Languages, Moon, ShieldCheck, Sun } from 'lucide-react';
import { ZordLogo } from '../../components/common/ZordLogo';
import {
  primaryText,
  secondaryBtn,
  secondaryText,
  subtleSurface,
  surfaceCard,
} from '../../components/ui/Primitives';
import { localizePaymentTerms } from '../../i18n/localizeData';
import { useZord } from '../../store/ZordContext';
import { Language } from '../../types/zord';

export const ProfileTab: React.FC = () => {
  const { darkMode, setDarkMode, language, setLanguage, t, openRelationship } = useZord();

  return (
    <div className="px-5 pt-4 pb-10 space-y-5 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted flex items-center justify-between ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <h1 className={`text-[24px] leading-tight font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.profileTab}
        </h1>
        <ZordLogo size="sm" dark={darkMode} />
      </div>

      <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-lg bg-[#141726] text-white font-extrabold text-base flex items-center justify-center shrink-0">
            RE
          </div>
          <div className="min-w-0">
            <h2 className={`text-base font-extrabold truncate ${primaryText(darkMode)}`}>
              Rahul Enterprises
            </h2>
            <p className={`text-xs truncate ${secondaryText(darkMode)}`}>
              Rahul Sharma · Pune, Maharashtra
            </p>
            <span
              className={`inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${
                darkMode
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                  : 'bg-[#EEF7F2] text-[#1E6B45] border-[#1E6B45]/25'
              }`}
            >
              <ShieldCheck className="w-3 h-3" /> {t.verifiedBusiness}
            </span>
          </div>
        </div>

        <div
          className={`pt-3 border-t space-y-2 text-xs ${
            darkMode ? 'border-[#2A2F3F]' : 'border-[#D9DCE6]'
          }`}
        >
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.phone}</span>
            <span className={`font-bold ${primaryText(darkMode)}`}>+91 98230 11204</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className={secondaryText(darkMode)}>{t.defaultPaymentTerms}</span>
            <span className={`font-bold text-right ${primaryText(darkMode)}`}>
              {localizePaymentTerms('Within 7 days of delivery', language)}
            </span>
          </div>
        </div>
      </div>

      <div className={`${surfaceCard(darkMode)} p-4 space-y-4`}>
        <div className="flex items-center gap-2">
          <Languages className="w-4 h-4 text-[#282D86] dark:text-[#9BA1F7]" />
          <h3 className={`text-sm font-extrabold ${primaryText(darkMode)}`}>
            {t.appearanceAndLanguage}
          </h3>
        </div>

        <div className="space-y-2">
          <p className={`text-xs font-semibold ${secondaryText(darkMode)}`}>{t.languageLabel}</p>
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
                  className={`py-2.5 px-2 rounded-lg text-xs font-bold border transition ${
                    active
                      ? 'bg-[#282D86] text-white border-[#282D86]'
                      : darkMode
                      ? 'bg-[#1E2233] text-[#F2F3F7] border-[#2E344D]'
                      : 'bg-white text-[#171A2B] border-[#D9DCE6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <p className={`text-xs font-semibold ${secondaryText(darkMode)}`}>{t.themeLabel}</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border flex items-center justify-center gap-2 transition ${
                !darkMode
                  ? 'bg-[#282D86] text-white border-[#282D86]'
                  : 'bg-[#1E2233] text-[#F2F3F7] border-[#2E344D]'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{t.lightMode}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(true)}
              className={`py-2.5 px-3 rounded-lg text-xs font-bold border flex items-center justify-center gap-2 transition ${
                darkMode
                  ? 'bg-[#282D86] text-white border-[#282D86]'
                  : 'bg-white text-[#171A2B] border-[#D9DCE6]'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>{t.darkMode}</span>
            </button>
          </div>
        </div>
      </div>

      <div className={`rounded-lg p-4 border space-y-3 ${subtleSurface(darkMode)}`}>
        <p className={`text-xs font-extrabold ${primaryText(darkMode)}`}>{t.quickJumpTools}</p>
        <button
          type="button"
          onClick={() => openRelationship('cp-abc')}
          className={`w-full py-2.5 px-3.5 text-xs flex items-center justify-between ${secondaryBtn(
            darkMode
          )}`}
        >
          <span>{t.openAbcHistory}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
