import React from 'react';
import { ChevronRight } from 'lucide-react';
import { primaryText, secondaryText, surfaceCard } from '../../components/ui/Primitives';
import { useZord } from '../../store/ZordContext';

export const PeopleTab: React.FC = () => {
  const { darkMode, t, counterparties, openRelationship } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-4 animate-fadeIn">
      <div className="space-y-1">
        <h1 className={`text-2xl font-bold tracking-tight ${primaryText(darkMode)}`}>
          {t.peopleTab}
        </h1>
        <p className={`text-xs ${secondaryText(darkMode)}`}>{t.peopleSubtitle}</p>
      </div>

      <div className="space-y-3">
        {counterparties.map((cp) => (
          <button
            key={cp.id}
            type="button"
            onClick={() => openRelationship(cp.id)}
            className={`w-full text-left p-4 flex items-center justify-between gap-3 ${surfaceCard(
              darkMode,
              true
            )}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-11 h-11 rounded-2xl font-bold text-sm flex items-center justify-center shrink-0 ${
                  darkMode ? 'bg-[#5B5CE2]/20 text-[#A5A6F6]' : 'bg-[#EEF0FF] text-[#5B5CE2]'
                }`}
              >
                {cp.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className={`text-sm font-bold truncate ${primaryText(darkMode)}`}>{cp.name}</p>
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
