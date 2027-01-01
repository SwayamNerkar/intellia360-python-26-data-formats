import React, { useState } from 'react';
import { FORMAT_BUG_CHALLENGES } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function FixFormatBugActivity({ onCheer, onEncourage, onHintToggle }) {
  const [bugIdx, setBugIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState(null);
  const [solvedBugs, setSolvedBugs] = useState({});
  const [showHint, setShowHint] = useState(false);

  const item = FORMAT_BUG_CHALLENGES[bugIdx];
  const isSolved = pickedOpt != null && item.options[pickedOpt]?.correct;

  const chooseFix = (idx) => {
    setPickedOpt(idx);
    const opt = item.options[idx];
    if (opt.correct) {
      setSolvedBugs(prev => ({ ...prev, [item.id]: true }));
      onCheer?.(`Bug ${bugIdx + 1} squashed!`);
    } else {
      onEncourage?.('Check the JSON/CSV rule in the hint and try again!');
    }
  };

  const selectBug = (idx) => {
    setBugIdx(idx);
    setPickedOpt(null);
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-rose-400/30">
        <div>
          <span className="text-xs font-black uppercase text-rose-300">Debug Byte&apos;s Engine</span>
          <h4 className="font-display font-bold text-white text-base sm:text-lg">{item.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          {FORMAT_BUG_CHALLENGES.map((b, i) => (
            <button
              key={b.id}
              onClick={() => selectBug(i)}
              className={`px-2.5 py-1 rounded-lg text-xs font-black cursor-pointer ${
                i === bugIdx
                  ? 'bg-amber-400 text-slate-950'
                  : solvedBugs[b.id]
                    ? 'bg-emerald-500/30 border border-emerald-400/60 text-emerald-200'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              B{i + 1}{solvedBugs[b.id] ? ' ✓' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Buggy Code & Error */}
      <CodeBox
        lines={isSolved ? item.expectedFix.split('\n') : item.buggyCode.split('\n')}
        output={isSolved ? '✅ Engine ran cleanly with 0 errors!' : `❌ ${item.errorMsg}`}
        title={isSolved ? 'fixed_engine.py' : 'buggy_engine.py'}
        compact
      />

      {/* Fix Options */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-black text-slate-300 uppercase tracking-wider">
          Choose the clean fix:
        </span>
        {item.options.map((opt, idx) => {
          const active = pickedOpt === idx;
          let cls = 'bg-[#14082e] border-purple-400/35 text-slate-100 hover:border-cyan-300';
          if (active) {
            cls = opt.correct
              ? 'bg-emerald-600/80 border-emerald-300 text-white shadow-[0_0_16px_rgba(74,222,128,0.5)]'
              : 'bg-rose-700/80 border-rose-300 text-white animate-shake';
          }
          return (
            <button
              key={idx}
              onClick={() => chooseFix(idx)}
              className={`w-full text-left font-mono font-bold text-xs sm:text-sm px-4 py-3 rounded-xl border-2 cursor-pointer transition ${cls}`}
            >
              {opt.label}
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

        {isSolved && bugIdx < FORMAT_BUG_CHALLENGES.length - 1 && (
          <button
            onClick={() => selectBug(bugIdx + 1)}
            className="btn-gold text-xs sm:text-sm px-5 py-2"
          >
            Next Bug →
          </button>
        )}
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 {item.hint}
        </div>
      )}

      {pickedOpt != null && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            item.options[pickedOpt].correct
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {item.options[pickedOpt].feedback}
        </div>
      )}
    </div>
  );
}
