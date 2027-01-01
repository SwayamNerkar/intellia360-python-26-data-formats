import React, { useState } from 'react';
import { FORMAT_CONVERTER_PRESETS } from '../../data/pythonData.js';
import { CodeBox } from '../CodeBox.jsx';

export function LiveFormatConverter({ onCheer, onEncourage, onHintToggle }) {
  const [rows, setRows] = useState(FORMAT_CONVERTER_PRESETS);
  const [viewMode, setViewMode] = useState('json'); // 'json' | 'csv' | 'python'
  const [prettyJson, setPrettyJson] = useState(true);
  const [useDictReader, setUseDictReader] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const updateRow = (idx, field, value) => {
    setRows(prev => prev.map((r, i) => (i === idx ? { ...r, [field]: value } : r)));
  };

  const jsonOutput = prettyJson
    ? JSON.stringify(rows.map(({ name, score, active }) => ({ name, score, active })), null, 2)
    : JSON.stringify(rows.map(({ name, score, active }) => ({ name, score, active })));

  const csvLines = [
    'name,score,active',
    ...rows.map(r => `${r.name || 'Bot'},${r.score},${r.active}`)
  ];

  const pythonLines = viewMode === 'json'
    ? [
        'import json',
        `records = ${JSON.stringify(rows.map(({ name, score, active }) => ({ name, score, active }))).replace(/true/g, 'True').replace(/false/g, 'False')}`,
        prettyJson ? 'output = json.dumps(records, indent=2)' : 'output = json.dumps(records)',
        'print(output)'
      ]
    : viewMode === 'csv'
      ? [
          'import csv',
          'with open("engine_scores.csv", "r") as f:',
          useDictReader ? '    for row in csv.DictReader(f):' : '    for row in csv.reader(f):',
          useDictReader ? '        print(row["name"], row["score"])' : '        print(row[0], row[1])'
        ]
      : [
          '# Python list of dicts in memory:',
          ...rows.map(r => `{"name": "${r.name}", "score": ${r.score}, "active": ${r.active ? 'True' : 'False'}},`)
        ];

  const terminalOutput = viewMode === 'json'
    ? jsonOutput
    : viewMode === 'csv'
      ? csvLines.join('\n')
      : rows.map(r => `{'name': '${r.name}', 'score': ${r.score}, 'active': ${r.active ? 'True' : 'False'}}`).join('\n');

  const runConversion = () => {
    const hasEmptyName = rows.some(r => !r.name.trim());
    if (hasEmptyName) {
      setFeedback({ ok: false, text: 'Give every bot a name before running the Data Engine!' });
      onEncourage?.('Make sure each row has a non-empty name.');
      return;
    }
    setFeedback({
      ok: true,
      text: `⚡ Engine converted ${rows.length} records into ${viewMode.toUpperCase()} (${viewMode === 'json' ? (prettyJson ? 'indent=2' : 'compact') : viewMode === 'csv' ? (useDictReader ? 'DictReader' : 'csv.reader') : 'Python list of dicts'})!`
    });
    onCheer?.('Awesome conversion in Byte’s Data Engine!');
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#14082c] px-4 py-2.5 rounded-xl border border-cyan-400/30">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'json', label: '🧩 JSON Output' },
            { id: 'csv', label: '📊 CSV Table' },
            { id: 'python', label: '🐍 Python Dicts' }
          ].map(m => (
            <button
              key={m.id}
              onClick={() => setViewMode(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black cursor-pointer transition ${
                viewMode === m.id
                  ? 'bg-cyan-400 text-slate-950 shadow-sm'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'json' && (
            <button
              onClick={() => setPrettyJson(p => !p)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer transition ${
                prettyJson
                  ? 'bg-emerald-600/40 border-emerald-400 text-emerald-200'
                  : 'bg-white/10 border-white/20 text-slate-300'
              }`}
            >
              indent={prettyJson ? '2' : 'None'}
            </button>
          )}
          {viewMode === 'csv' && (
            <button
              onClick={() => setUseDictReader(d => !d)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer transition ${
                useDictReader
                  ? 'bg-purple-600/40 border-purple-400 text-purple-200'
                  : 'bg-white/10 border-white/20 text-slate-300'
              }`}
            >
              {useDictReader ? 'csv.DictReader' : 'csv.reader'}
            </button>
          )}
        </div>
      </div>

      {/* Live Editable Records */}
      <div className="bg-[#100726] border border-purple-400/35 rounded-2xl p-3 flex flex-col gap-2">
        <span className="text-xs font-black text-amber-300 uppercase tracking-wider">
          Edit Engine Records Live:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {rows.map((r, idx) => (
            <div key={r.id} className="bg-[#180d38] border border-purple-400/30 rounded-xl p-2.5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-slate-400">Row {idx + 1}</span>
                <button
                  onClick={() => updateRow(idx, 'active', !r.active)}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold cursor-pointer border ${
                    r.active
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                      : 'bg-rose-500/25 border-rose-400 text-rose-200'
                  }`}
                >
                  {viewMode === 'json' ? (r.active ? 'true' : 'false') : (r.active ? 'True' : 'False')}
                </button>
              </div>
              <input
                type="text"
                value={r.name}
                onChange={e => updateRow(idx, 'name', e.target.value.replace(/,/g, ''))}
                placeholder="Bot name"
                className="bg-[#0b041d] border border-white/20 rounded-lg px-2.5 py-1 text-xs sm:text-sm font-mono text-white outline-none focus:border-cyan-400"
              />
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-300">XP:</span>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={r.score}
                  onChange={e => updateRow(idx, 'score', Number(e.target.value))}
                  className="flex-1 accent-amber-400 cursor-pointer"
                />
                <span className="font-mono text-xs font-bold text-amber-300 w-8 text-right">{r.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Code + Output */}
      <CodeBox lines={pythonLines} output={terminalOutput} title="live_converter.py" compact />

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

        <button
          onClick={runConversion}
          className="btn-gold text-xs sm:text-sm px-5 py-2 cursor-pointer"
        >
          ⚡ Run Data Engine
        </button>
      </div>

      {showHint && (
        <div className="p-3 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs sm:text-sm font-bold fade-in-up">
          💡 Notice how booleans appear as lowercase <code className="font-mono">true/false</code> in JSON, capitalized <code className="font-mono">True/False</code> in Python, and plain text in CSV!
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
