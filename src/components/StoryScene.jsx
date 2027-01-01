import React, { useState, useEffect } from 'react';

const PALETTES = [
  'from-purple-900/85 via-[#160b36] to-indigo-950/95 border-purple-400/45',
  'from-cyan-900/75 via-[#11123a] to-purple-950/95 border-cyan-400/45',
  'from-amber-900/65 via-[#1b0e38] to-purple-950/95 border-amber-400/45',
  'from-emerald-900/65 via-[#0e1a36] to-indigo-950/95 border-emerald-400/45',
  'from-pink-900/65 via-[#1b0c36] to-purple-950/95 border-pink-400/45',
  'from-indigo-900/80 via-[#130b36] to-violet-950/95 border-indigo-400/45',
  'from-sky-900/75 via-[#101238] to-purple-950/95 border-sky-400/45',
  'from-fuchsia-900/75 via-[#180a36] to-amber-950/75 border-amber-300/55',
];

export function StoryScene({ slide, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const [showSpotlight, setShowSpotlight] = useState(false);

  const imgSrc = slide.image || `/assets/images/slide${index + 1}.jpg`;
  const palette = PALETTES[index % PALETTES.length];
  const sceneEmoji = slide.sceneEmoji || '🤖';
  const sceneTag = slide.sceneTag || `Scene ${index + 1}`;
  const sceneSub = slide.sceneSub || slide.title;

  useEffect(() => {
    setImgError(false);
    setShowSpotlight(false);
  }, [index, imgSrc]);

  if (!imgError) {
    return (
      <div
        onClick={() => setShowSpotlight(s => !s)}
        title="Click to toggle Byte's Story Spotlight"
        className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 h-60 sm:h-72 lg:h-[340px] w-full bg-[#0c0524] flex items-center justify-center shrink-0 cursor-pointer group select-none"
      >
        <img
          src={imgSrc}
          alt={slide.title}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover rounded-3xl group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top HUD Pills */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="bg-black/65 backdrop-blur-md border border-white/20 text-amber-300 font-mono font-bold text-xs px-3 py-1 rounded-full shadow-lg">
            {sceneTag}
          </span>
          <span className="bg-black/65 backdrop-blur-md border border-white/20 text-slate-100 font-mono text-xs px-2.5 py-1 rounded-full shadow-lg">
            Slide {index + 1}/8
          </span>
        </div>

        {/* Interactive Bottom Spotlight */}
        <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 flex items-center justify-between gap-2 transition-all duration-300">
          <p className="font-display font-bold text-xs sm:text-sm text-white truncate">
            {showSpotlight && slide.sceneBadge ? `✨ ${slide.sceneBadge}` : sceneSub}
          </p>
          <span className="text-[11px] font-mono text-cyan-300 shrink-0">
            {showSpotlight ? 'Tap to hide' : 'Tap ✨'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative rounded-3xl overflow-hidden shadow-2xl border-2 h-60 sm:h-72 lg:h-[320px] w-full bg-gradient-to-br ${palette} flex flex-col items-center justify-between p-5 select-none group`}
    >
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(250,204,21,0.4) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(56,189,248,0.4) 0%, transparent 45%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 28px 28px, 28px 28px'
        }}
      />

      <span className="absolute top-12 left-7 text-amber-300/50 text-xs animate-pulse pointer-events-none">✦</span>
      <span className="absolute bottom-14 right-8 text-cyan-300/50 text-sm animate-pulse pointer-events-none" style={{ animationDelay: '0.8s' }}>✦</span>
      <span className="absolute top-1/3 right-10 text-purple-300/40 text-xs animate-pulse pointer-events-none" style={{ animationDelay: '1.4s' }}>●</span>

      <div className="w-full flex items-center justify-between z-10">
        <span className="bg-black/45 backdrop-blur-sm border border-white/20 text-amber-300 font-mono font-bold text-xs px-3 py-1 rounded-full shadow-sm">
          {sceneTag}
        </span>
        <span className="bg-white/10 backdrop-blur-sm border border-white/15 text-slate-200 font-mono text-xs px-2.5 py-1 rounded-full">
          Slide {index + 1}/8
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center my-auto gap-2.5">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-dashed border-cyan-300/30 animate-[spin_18s_linear_infinite]" />
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0c0424]/85 border-2 border-amber-400/70 shadow-[0_0_38px_rgba(250,204,21,0.4)] flex items-center justify-center text-5xl sm:text-6xl transition-transform duration-500 group-hover:scale-105">
            {sceneEmoji}
          </div>
          <div className="absolute -bottom-1 -right-2 w-9 h-9 rounded-full bg-[#1a0d3c] border-2 border-cyan-400/70 flex items-center justify-center text-lg shadow-lg">
            🤖
          </div>
        </div>

        {slide.sceneBadge && (
          <div className="bg-[#0c0424]/90 border border-cyan-400/50 text-cyan-200 font-mono font-bold text-xs sm:text-sm px-4 py-1 rounded-full shadow-lg">
            {slide.sceneBadge}
          </div>
        )}
      </div>

      <div className="w-full text-center z-10 bg-black/25 rounded-xl px-3 py-1.5 border border-white/10">
        <p className="font-display font-bold text-xs sm:text-sm text-slate-100 truncate">
          {sceneSub}
        </p>
      </div>
    </div>
  );
}
