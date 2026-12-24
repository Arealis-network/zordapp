import React from 'react';
import { ChevronRight } from 'lucide-react';
import { primaryText, secondaryText } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';

export const PeopleTab: React.FC = () => {
  const { darkMode, t, counterparties, openRelationship } = useZord();

  return (
    <div className="px-5 pt-4 pb-10 space-y-4 animate-fadeIn">
      <div
        className={`pb-3 border-b border-dotted space-y-1 ${
          darkMode ? 'border-[#333A52]' : 'border-[#B8BED9]'
        }`}
      >
        <h1 className={`text-[24px] leading-tight font-extrabold tracking-[-0.025em] ${primaryText(darkMode)}`}>
          {t.peopleTab}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.peopleSubtitle}</p>
      </div>

      <div
        className={`divide-y ${
          darkMode ? 'divide-[#2A2F3F]' : 'divide-[#D9DCE6]'
        }`}
      >
        {counterparties.map((cp) => (
          <button
            key={cp.id}
            type="button"
            onClick={() => openRelationship(cp.id)}
            className="w-full text-left py-3.5 flex items-center justify-between gap-3 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-lg font-extrabold text-xs flex items-center justify-center shrink-0 ${
                  darkMode ? 'bg-[#282D86]/35 text-[#9BA1F7]' : 'bg-[#ECEEFF] text-[#282D86]'
                }`}
              >
                {cp.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className={`text-[15px] font-extrabold truncate group-hover:underline ${primaryText(darkMode)}`}>
                  {cp.name}
                </p>
                <p className={`text-xs truncate ${secondaryText(darkMode)}`}>
                  {cp.contactPerson} · {cp.city}
                </p>
              </div>
            </div>
            <ChevronRight className={`w-4 h-4 shrink-0 ${secondaryText(darkMode)}`} />
          </button>
        ))}
      </div>
    </div>
  );
};
