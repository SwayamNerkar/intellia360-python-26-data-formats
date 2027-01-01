import React, { useState } from 'react';
import { FORMAT_DETECTIVE_CASES } from '../../data/pythonData.js';
import { CodeBox, TYPE_META } from '../CodeBox.jsx';

const FORMAT_TYPES = ['csv', 'json', 'dict', 'list'];

export function FormatDetectiveActivity({ onCheer, onEncourage, onHintToggle }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [solvedCases, setSolvedCases] = useState({});
  const [showClue, setShowClue] = useState(false);

  const item = FORMAT_DETECTIVE_CASES[caseIdx];
  const isCorrect = picked === item.answer;

  const chooseType = (t) => {
    setPicked(t);
    if (t === item.answer) {
      setSolvedCases(prev => ({ ...prev, [item.id]: true }));
      onCheer?.(`Case ${caseIdx + 1} solved! ${item.suspect} is ${t.toUpperCase()}!`);
    } else {
      onEncourage?.('Inspect the quotes, brackets, and commas carefully!');
    }
  };

  const selectCase = (idx) => {
    setCaseIdx(idx);
    setPicked(null);
    setShowClue(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">{item.difficulty}</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">
            🔎 Inspect Transmission: <code className="font-mono text-amber-300">{item.suspect}</code>
          </h4>
        </div>
        <div className="flex items-center gap-1.5">
          {FORMAT_DETECTIVE_CASES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => selectCase(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === caseIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedCases[c.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              C{i + 1}{solvedCases[c.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Suspect Code */}
      <CodeBox
        lines={item.code}
        output={isCorrect ? `Detected Format: ${TYPE_META[item.answer].fullName}` : null}
        title={item.suspect}
        compact
      />

      {/* 4 Format Choice Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {FORMAT_TYPES.map(t => {
          const meta = TYPE_META[t];
          const active = picked === t;
          let stateClass = 'bg-[#14082e] border-purple-400/35 hover:border-cyan-300';
          if (active) {
            stateClass = isCorrect
              ? 'bg-emerald-600/80 border-emerald-300 shadow-[0_0_20px_rgba(74,222,128,0.5)] scale-[1.02]'
              : 'bg-rose-700/80 border-rose-300 animate-shake';
          }

          return (
            <button
              key={t}
              onClick={() => chooseType(t)}
              className={`rounded-2xl border-2 p-3 flex flex-col items-center text-center cursor-pointer transition min-h-[104px] ${stateClass}`}
            >
              <span className="text-3xl mb-1">{meta.icon}</span>
              <span className="font-mono font-extrabold text-base text-white">{meta.label}</span>
              <span className="text-[11px] font-bold text-slate-200">{meta.shortDesc}</span>
            </button>
          );
        })}
      </div>

      {/* Clue & Next Case */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowClue(c => {
            const next = !c;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          🔎 {showClue ? 'Hide Clue' : 'Inspect Clue (Hint)'}
        </button>

        {isCorrect && caseIdx < FORMAT_DETECTIVE_CASES.length - 1 && (
          <button
            onClick={() => selectCase(caseIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Detective Case →
          </button>
        )}
      </div>

      {showClue && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 Clue: {item.clue}
        </div>
      )}

      {picked && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            isCorrect
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {isCorrect ? `🎉 Case Solved! ${item.explanation}` : `Not ${picked.toUpperCase()}! ${item.clue}`}
        </div>
      )}
    </div>
  );
}
