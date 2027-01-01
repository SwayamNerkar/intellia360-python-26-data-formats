import React, { useState } from 'react';
import { FORMAT_SORT_CARDS } from '../../data/pythonData.js';
import { TYPE_META } from '../CodeBox.jsx';

const BUCKETS = ['csv', 'json'];

export function FormatSorterActivity({ onCheer, onEncourage, onHintToggle }) {
  const [sorted, setSorted] = useState({});
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [dragCardId, setDragCardId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const remaining = FORMAT_SORT_CARDS.filter(c => !sorted[c.id]);
  const allDone = remaining.length === 0;

  const tryDrop = (bucket, cardId) => {
    const id = cardId || dragCardId || selectedCardId;
    if (!id) return;
    const card = FORMAT_SORT_CARDS.find(c => c.id === id);
    if (!card || sorted[card.id]) return;

    setSelectedCardId(null);
    setDragCardId(null);

    if (card.answer === bucket) {
      const next = { ...sorted, [card.id]: bucket };
      setSorted(next);
      setFeedback({ ok: true, text: `✅ ${card.text} belongs to ${bucket.toUpperCase()}! ${card.note}` });
      if (Object.keys(next).length === FORMAT_SORT_CARDS.length) {
        onCheer?.('All 8 data format cards sorted! Byte’s Engine is spotless!');
      } else {
        onCheer?.('Nice sort!');
      }
    } else {
      setFeedback({
        ok: false,
        text: `Not ${bucket.toUpperCase()}! Look closely at the punctuation or function name on ${card.text}.`
      });
      onEncourage?.('Check if it uses commas/tables (CSV) or braces/loads/dumps (JSON)!');
    }
  };

  const resetAll = () => {
    setSorted({});
    setSelectedCardId(null);
    setDragCardId(null);
    setFeedback(null);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Progress */}
      <div className="flex items-center justify-between bg-[#14082c] px-4 py-2 rounded-xl border border-purple-400/30">
        <span className="text-xs sm:text-sm font-black text-cyan-300">
          Sorted: {Object.keys(sorted).length} / {FORMAT_SORT_CARDS.length}
        </span>
        {Object.keys(sorted).length > 0 && (
          <button
            onClick={resetAll}
            className="text-xs font-bold text-slate-300 hover:text-white bg-white/10 px-3 py-1 rounded-lg cursor-pointer"
          >
            🔄 Reset
          </button>
        )}
      </div>

      {/* Card Tray */}
      <div className="bg-[#120729] border border-purple-400/30 rounded-2xl p-3 flex flex-col items-center gap-2">
        <span className="text-xs font-extrabold text-slate-300 text-center">
          {allDone
            ? '🎉 Every card sorted into the right Format Pod!'
            : 'Drag each card into CSV or JSON below (or tap a card, then tap a pod):'}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2 min-h-[46px]">
          {remaining.map(c => {
            const picked = selectedCardId === c.id;
            return (
              <button
                key={c.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', c.id);
                  setDragCardId(c.id);
                }}
                onDragEnd={() => setDragCardId(null)}
                onClick={() => setSelectedCardId(picked ? null : c.id)}
                className={`font-mono font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-xl border-2 cursor-grab active:cursor-grabbing transition min-h-[42px] ${
                  picked
                    ? 'bg-amber-400 text-slate-950 border-white scale-105 shadow-[0_0_16px_rgba(250,204,21,0.7)]'
                    : 'bg-[#1c1042] text-white border-purple-400/50 hover:border-cyan-300'
                }`}
              >
                {c.text}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2 Format Buckets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {BUCKETS.map(b => {
          const meta = TYPE_META[b];
          const items = FORMAT_SORT_CARDS.filter(c => sorted[c.id] === b);
          return (
            <div
              key={b}
              onDragOver={e => e.preventDefault()}
              onDrop={e => {
                e.preventDefault();
                const dt = e.dataTransfer?.getData('text/plain');
                tryDrop(b, dt || dragCardId);
              }}
              onClick={() => selectedCardId && tryDrop(b, selectedCardId)}
              className={`rounded-2xl border-2 p-3.5 flex flex-col gap-2 min-h-[160px] transition ${
                selectedCardId || dragCardId
                  ? 'bg-[#180f3c] border-dashed border-cyan-300 cursor-pointer hover:bg-[#221552]'
                  : `bg-[#100726] ${meta.badgeClass}`
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{meta.icon}</span>
                  <div className="text-left">
                    <p className="font-mono font-extrabold text-base text-white">{meta.label}</p>
                    <p className="text-[11px] font-bold text-slate-300">{meta.fullName}</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold bg-black/30 px-2.5 py-0.5 rounded-full">
                  {items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {items.map(it => (
                  <span
                    key={it.id}
                    className="font-mono text-xs font-bold bg-black/40 border border-white/15 text-slate-100 px-2.5 py-1 rounded-lg animate-pop-in"
                  >
                    {it.text}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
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
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 CSV uses comma-separated rows and <code className="font-mono">csv.DictReader / writerow</code>. JSON uses <code className="font-mono">{`{}`}</code>, double quotes, lowercase <code className="font-mono">true/null</code>, and <code className="font-mono">json.loads / json.dumps</code>!
        </div>
      )}

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs sm:text-sm font-extrabold border fade-in-up ${
            feedback.ok
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
              : 'bg-rose-950/90 border-rose-400/60 text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
