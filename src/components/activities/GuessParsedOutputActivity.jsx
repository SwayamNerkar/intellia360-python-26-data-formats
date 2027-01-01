import React, { useState } from 'react';
import { FORMAT_OUTPUT_CHALLENGES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function GuessParsedOutputActivity({ onCheer, onEncourage, onHintToggle }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [solved, setSolved] = useState({});
  const [showHint, setShowHint] = useState(false);

  const item = FORMAT_OUTPUT_CHALLENGES[idx];
  const isCorrect = picked === item.correctIndex;

  const choose = (optIdx) => {
    setPicked(optIdx);
    if (optIdx === item.correctIndex) {
      setSolved(prev => ({ ...prev, [item.id]: true }));
      onCheer?.('Exact output prediction!');
    } else {
      onEncourage?.('Trace each line from top to bottom and check the hint!');
    }
  };

  const selectChallenge = (nextIdx) => {
    setIdx(nextIdx);
    setPicked(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div>
          <span className="text-xs font-black uppercase text-cyan-300">Trace &amp; Predict</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{item.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {FORMAT_OUTPUT_CHALLENGES.map((c, i) => (
            <button
              key={c.id}
              onClick={() => selectChallenge(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === idx
                  ? 'bg-amber-400 text-slate-950'
                  : solved[c.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              T{i + 1}{solved[c.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Code Snippet */}
      <CodeBox
        lines={item.code}
        output={isCorrect ? item.options[item.correctIndex] : null}
        title={`trace_${idx + 1}.py`}
        compact
      />

      {/* 4 Output Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {item.options.map((opt, optIdx) => {
          const active = picked === optIdx;
          let cls = 'bg-[#14082e] border-purple-400/35 text-slate-100 hover:border-cyan-300';
          if (active) {
            cls = optIdx === item.correctIndex
              ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_16px_rgba(74,222,128,0.5)]'
              : 'bg-rose-700/80 border-rose-300 text-white animate-shake';
          }
          return (
            <button
              key={optIdx}
              onClick={() => choose(optIdx)}
              className={`font-mono font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border-2 cursor-pointer transition text-center ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => setShowHint(h => {
            const next = !h;
            onHintToggle?.(next);
            return next;
          })}
          className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-bold text-xs sm:text-sm px-4 py-2 rounded-xl cursor-pointer transition min-h-[40px]"
        >
          💡 {showHint ? 'Hide Hint' : 'Hint'}
        </button>

        {isCorrect && idx < FORMAT_OUTPUT_CHALLENGES.length - 1 && (
          <button
            onClick={() => selectChallenge(idx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Trace →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {picked != null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            isCorrect
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {isCorrect ? `🎉 Correct! ${item.explanation}` : `Not quite! ${item.hint}`}
        </div>
      )}
    </div>
  );
}
