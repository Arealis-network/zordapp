import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useZord } from '../../store/ZordContext';

export const PeopleTab: React.FC = () => {
  const { darkMode, t, counterparties, openRelationship } = useZord();

  return (
    <div className="px-5 pt-4 pb-28 space-y-4 animate-fadeIn">
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          {t.peopleTab}
        </h1>
        <p className="text-xs text-slate-500">{t.peopleSubtitle}</p>
      </div>
      <div className="space-y-3">
        {counterparties.map((cp) => (
          <button
            key={cp.id}
            onClick={() => openRelationship(cp.id)}
            className={`w-full text-left border rounded-2xl p-4 flex items-center justify-between transition ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800/80 border-slate-800'
                : 'bg-white hover:bg-slate-50 border-slate-200/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl font-bold text-sm flex items-center justify-center ${
                  darkMode ? 'bg-indigo-950 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                }`}
              >
                {cp.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {cp.name}
                </p>
                <p className="text-xs text-slate-500">
                  {cp.contactPerson} · {cp.city}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        ))}
      </div>
    </div>
  );
};
