import React from 'react';

const PALETTES = [
  'from-purple-900/80 via-[#160b36] to-indigo-950/90 border-purple-400/40',
  'from-cyan-900/70 via-[#11123a] to-purple-950/90 border-cyan-400/40',
  'from-amber-900/60 via-[#1b0e38] to-purple-950/90 border-amber-400/40',
  'from-emerald-900/60 via-[#0e1a36] to-indigo-950/90 border-emerald-400/40',
  'from-pink-900/60 via-[#1b0c36] to-purple-950/90 border-pink-400/40',
  'from-indigo-900/75 via-[#130b36] to-violet-950/90 border-indigo-400/40',
  'from-sky-900/70 via-[#101238] to-purple-950/90 border-sky-400/40',
  'from-fuchsia-900/70 via-[#180a36] to-amber-950/70 border-amber-300/50',
];

export function StoryScene({ slide, index = 0 }) {
  const palette = PALETTES[index % PALETTES.length];
  const sceneEmoji = slide.sceneEmoji || '🤖';
  const sceneTag = slide.sceneTag || `Scene ${index + 1}`;
  const sceneSub = slide.sceneSub || slide.title;

  return (
    <div
      className={`relative rounded-3xl overflow-hidden shadow-2xl border-2 h-60 sm:h-72 lg:h-[320px] w-full bg-gradient-to-br ${palette} flex flex-col items-center justify-between p-5 select-none`}
    >
      {/* Decorative cosmic grid & glow */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 25%, rgba(250,204,21,0.35) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(56,189,248,0.35) 0%, transparent 45%)'
        }}
      />

      {/* Top HUD Bar */}
      <div className="w-full flex items-center justify-between z-10">
        <span className="bg-black/40 border border-white/20 text-amber-300 font-mono font-bold text-xs px-3 py-1 rounded-full">
          {sceneTag}
        </span>
        <span className="bg-white/10 border border-white/15 text-slate-200 font-mono text-xs px-2.5 py-1 rounded-full">
          Slide {index + 1}/8
        </span>
      </div>

      {/* Center Illustrated Mascot & Topic Visual */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto gap-2">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0c0424]/80 border-2 border-amber-400/60 shadow-[0_0_35px_rgba(250,204,21,0.35)] flex items-center justify-center text-5xl sm:text-6xl">
          {sceneEmoji}
        </div>
        {slide.sceneBadge && (
          <div className="bg-[#0c0424]/90 border border-cyan-400/50 text-cyan-200 font-mono font-bold text-xs sm:text-sm px-4 py-1 rounded-full shadow-lg">
            {slide.sceneBadge}
          </div>
        )}
      </div>

      {/* Bottom Caption */}
      <div className="w-full text-center z-10">
        <p className="font-display font-bold text-xs sm:text-sm text-slate-200/90 truncate">
          {sceneSub}
        </p>
      </div>
    </div>
  );
}
