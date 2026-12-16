import React from 'react';
import { X } from 'lucide-react';
import { useZord } from '../../store/ZordContext';

export const AskQuestionSheet: React.FC = () => {
  const {
    showQuestionSheet,
    setShowQuestionSheet,
    darkMode,
    t,
    questionText,
    setQuestionText,
    handleSendQuestion,
  } = useZord();

  if (!showQuestionSheet) return null;

  return (
    <div className="absolute inset-0 bg-slate-950/55 backdrop-blur-2xs z-40 flex items-end justify-center animate-fadeIn">
      <div
        className={`w-full rounded-t-3xl p-5 space-y-4 shadow-2xl border-t ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.askQuestion}
          </h3>
          <button
            onClick={() => setShowQuestionSheet(false)}
            className="p-1.5 rounded-full hover:bg-slate-800/40"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>
        <form onSubmit={handleSendQuestion} className="space-y-3">
          <input
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            placeholder="e.g. Should I dispatch morning or afternoon?"
            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm ${
              darkMode
                ? 'bg-slate-800 border-slate-700 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          />
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-sm shadow-md"
          >
            Send question
          </button>
        </form>
      </div>
    </div>
  );
};
