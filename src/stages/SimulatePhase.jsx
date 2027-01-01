import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { playMappedAudio, playCheer, playEncourage, stopNarration } from '../utils/narration.js';
import { FormatSlotChallenge } from '../components/activities/FormatSlotChallenge.jsx';
import { LiveFormatConverter } from '../components/activities/LiveFormatConverter.jsx';
import { FormatSorterActivity } from '../components/activities/FormatSorterActivity.jsx';
import { FormatDetectiveActivity } from '../components/activities/FormatDetectiveActivity.jsx';
import { FixFormatBugActivity } from '../components/activities/FixFormatBugActivity.jsx';
import { GuessParsedOutputActivity } from '../components/activities/GuessParsedOutputActivity.jsx';

const STATIONS = [
  {
    id: 1,
    icon: '⚙️',
    title: 'Station 1: Data Engine Builders',
    subtitle: 'Map tools & convert live data',
    activities: [
      { id: 'slot', title: 'Activity 1: JSON/CSV Mapping Slot Challenge', icon: '🧩', desc: 'Drag and drop Python tools and values into matching Byte’s Data Engine slots!' },
      { id: 'converter', title: 'Activity 2: Live JSON & CSV Data Converter', icon: '⚡', desc: 'Edit live records and switch between JSON, CSV, and Python dictionary views!' }
    ]
  },
  {
    id: 2,
    icon: '🔎',
    title: 'Station 2: Format Masters',
    subtitle: 'Sort formats & solve mysteries',
    activities: [
      { id: 'sorter', title: 'Activity 3: CSV vs JSON Sorter', icon: '🗂️', desc: 'Sort syntax snippets and Python functions into the CSV or JSON Format Pod!' },
      { id: 'detective', title: 'Activity 4: Data Format Detective', icon: '🕵️', desc: 'Inspect mystery transmissions to identify CSV, JSON, Python dict, or list!' }
    ]
  },
  {
    id: 3,
    icon: '💻',
    title: 'Station 3: Code & Output Lab',
    subtitle: 'Squash bugs & trace output',
    activities: [
      { id: 'fix', title: 'Activity 5: Fix the JSON/CSV Bug', icon: '🐞', desc: 'Squash single quotes, trailing commas, Python True/None in JSON, and string math bugs!' },
      { id: 'output', title: 'Activity 6: Guess the Parsed Output', icon: '🖥️', desc: 'Trace json.loads(), json.dumps(), and csv.DictReader() to predict print() output!' }
    ]
  }
];

export function SimulatePhase({ muted, onNext }) {
  const [stationId, setStationId] = useState(1);
  const [actIdx, setActIdx] = useState(0);

  const currentStation = STATIONS.find(s => s.id === stationId) || STATIONS[0];
  const currentActivity = currentStation.activities[actIdx] || currentStation.activities[0];

  useEffect(() => {
    playMappedAudio(`sim_act_${currentActivity.id}`, muted);
    return () => stopNarration();
  }, [currentActivity.id, muted]);

  const handleCheer = (text) => playCheer(text, muted);
  const handleEncourage = (text) => playEncourage(text, muted);
  const handleHintAudio = (showing) => {
    if (showing) {
      playMappedAudio(`sim_hint_${currentActivity.id}`, muted);
    } else {
      stopNarration();
    }
  };

  const nextActivity = () => {
    if (actIdx < currentStation.activities.length - 1) {
      setActIdx(i => i + 1);
    } else if (stationId < STATIONS.length) {
      setStationId(s => s + 1);
      setActIdx(0);
    } else {
      onNext();
    }
  };

  const prevActivity = () => {
    if (actIdx > 0) {
      setActIdx(i => i - 1);
    } else if (stationId > 1) {
      setStationId(s => s - 1);
      setActIdx(1);
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto">
        <div className="w-24 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        <h2 className="font-display font-bold text-xl sm:text-3xl text-white flex items-center gap-2.5 mb-2.5 shrink-0">
          <span className="text-2xl sm:text-3xl">🧪</span>
          <span>Byte&apos;s Data Engine Stations</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 w-full items-stretch flex-1 min-h-0">
          {/* Left Column: Station Selector Tabs + Practice CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-3 shrink-0">
            <div className="flex flex-col gap-2.5">
              {STATIONS.map(st => {
                const active = st.id === stationId;
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      setStationId(st.id);
                      setActIdx(0);
                    }}
                    className={`p-3.5 sm:p-4 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      active
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_22px_rgba(56,189,248,0.4)] scale-[1.01]'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                        active ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                      }`}>
                        {st.icon}
                      </div>
                      <div>
                        <p className="font-display font-bold text-sm sm:text-base leading-tight">{st.title}</p>
                        <p className="text-xs font-extrabold text-slate-300 mt-0.5">{st.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-base">🔓</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={onNext}
              className="btn-gold font-display font-bold text-sm sm:text-base py-3.5 px-5 shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>Go to Practice Phase!</span>
              <span>→</span>
            </button>
          </div>

          {/* Right Column: Active Lab Canvas */}
          <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-4 sm:p-5 flex flex-col justify-between shadow-inner flex-1 min-h-0">
            {/* Activity Header & Quick Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5 mb-3 shrink-0">
              <h3 className="font-display font-bold text-lg sm:text-2xl text-cyan-300 flex items-center gap-2">
                <span className="text-2xl sm:text-3xl">{currentActivity.icon}</span>
                <span>{currentActivity.title}</span>
              </h3>

              <div className="flex items-center gap-1.5">
                {currentStation.activities.map((act, idx) => (
                  <button
                    key={act.id}
                    onClick={() => setActIdx(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-black cursor-pointer transition ${
                      idx === actIdx
                        ? 'bg-cyan-400 text-slate-950 shadow-sm'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    Lab {idx + 1}/2
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Interactive Activity Area */}
            <div className="flex-1 min-h-0 overflow-y-auto cosmic-scroll pr-1">
              <p className="text-slate-200 text-xs sm:text-sm font-extrabold mb-3">
                {currentActivity.desc}
              </p>

              {currentActivity.id === 'slot' && (
                <FormatSlotChallenge onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
              {currentActivity.id === 'converter' && (
                <LiveFormatConverter onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
              {currentActivity.id === 'sorter' && (
                <FormatSorterActivity onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
              {currentActivity.id === 'detective' && (
                <FormatDetectiveActivity onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
              {currentActivity.id === 'fix' && (
                <FixFormatBugActivity onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
              {currentActivity.id === 'output' && (
                <GuessParsedOutputActivity onCheer={handleCheer} onEncourage={handleEncourage} onHintToggle={handleHintAudio} />
              )}
            </div>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between border-t border-white/15 pt-3 mt-3 shrink-0 gap-2">
              <button
                onClick={prevActivity}
                disabled={stationId === 1 && actIdx === 0}
                className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/25 text-white font-display font-bold text-xs sm:text-sm px-4 sm:px-6 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
              >
                ← Previous Lab
              </button>

              <button
                onClick={nextActivity}
                className="btn-gold text-xs sm:text-sm font-black px-5 sm:px-7 py-2 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition cursor-pointer"
              >
                <span>{stationId === 3 && actIdx === 1 ? 'Go to Practice Phase' : 'Next Lab'}</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
