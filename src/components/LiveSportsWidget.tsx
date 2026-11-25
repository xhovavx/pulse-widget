import React, { useState } from 'react';
import { 
  Volume2, 
  VolumeX, 
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Flame,
  ShieldAlert,
  Crosshair,
  Anchor,
  RadioTower,
  FileText
} from 'lucide-react';
import { SportsEventData, SportsStoryItem } from '../data/sportsEvents';

interface LiveSportsWidgetProps {
  eventData: SportsEventData;
  onWatchNow: () => void;
  onOpenBetting: () => void;
  isWireframe?: boolean;
}

export const LiveSportsWidget: React.FC<LiveSportsWidgetProps> = ({
  eventData,
  onWatchNow,
  onOpenBetting,
  isWireframe = false
}) => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isOddsExpanded, setIsOddsExpanded] = useState(true);

  const activeStory: SportsStoryItem = eventData.stories[activeStoryIndex] || eventData.stories[0];

  const handleCtaClick = () => {
    // LIFO Event Stack Logic: clicking the primary CTA always navigates to the LATEST (most recent) story
    setActiveStoryIndex(0);
    onWatchNow();
  };

  const getEventBadge = (type: SportsStoryItem['type']) => {
    switch (type) {
      case 'goal':
        return <span className="text-[10px] leading-none">⚽</span>;
      case 'card-red':
        return <span className="inline-block w-2 h-2.5 bg-red-600 rounded-[1.5px] border border-red-400" />;
      case 'card-yellow':
        return <span className="inline-block w-2 h-2.5 bg-amber-400 rounded-[1.5px] border border-amber-300" />;
      case 'var':
        return <span className="text-[6.5px] font-black bg-blue-600 text-white px-1 py-0.2 rounded leading-none tracking-tight">VAR</span>;
      case 'touchdown':
        return <span className="text-[6.5px] font-black bg-emerald-600 text-white px-1 py-0.2 rounded leading-none tracking-tight">TD</span>;
      case 'field-goal':
        return <span className="text-[6.5px] font-black bg-amber-500 text-black px-1 py-0.2 rounded leading-none tracking-tight">FG</span>;
      case 'interception':
        return <span className="text-[6.5px] font-black bg-purple-600 text-white px-1 py-0.2 rounded leading-none tracking-tight">INT</span>;
      case 'strike':
        return <Crosshair className="w-2.5 h-2.5 text-red-500" />;
      case 'naval':
        return <Anchor className="w-2.5 h-2.5 text-sky-400" />;
      case 'defense':
        return <ShieldAlert className="w-2.5 h-2.5 text-amber-400" />;
      case 'briefing':
        return <FileText className="w-2.5 h-2.5 text-slate-300" />;
      case 'alert':
        return <RadioTower className="w-2.5 h-2.5 text-rose-400" />;
      default:
        return <Flame className="w-2.5 h-2.5 text-amber-400" />;
    }
  };

  // Wireframe Mode Rendering
  if (isWireframe) {
    return (
      <div className="w-full select-none font-mono">
        <div className="w-full bg-slate-950/95 rounded-[22px] border-2 border-cyan-400/80 shadow-[0_0_20px_rgba(34,211,238,0.25)] p-3 text-cyan-300 text-xs">
          {/* Wireframe Header */}
          <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border border-dashed border-cyan-400 flex items-center justify-center text-[9px]">
                LOGO
              </div>
              <span className="text-[10px] font-bold tracking-wider">{eventData.title}</span>
            </div>
            {eventData.eventType === 'sports' && eventData.homeTeam && eventData.awayTeam ? (
              <div className="border border-cyan-400 px-2 py-0.5 rounded text-[10px] font-bold">
                {eventData.homeTeam.code} {eventData.homeTeam.score} : {eventData.awayTeam.score} {eventData.awayTeam.code}
              </div>
            ) : (
              <div className="border border-red-500 px-2 py-0.5 rounded text-[9px] font-bold text-red-400">
                LIVE NEWS DISPATCH
              </div>
            )}
          </div>

          {/* Wireframe Odds Bar (Only for sports) */}
          {eventData.eventType === 'sports' && (
            <div 
              onClick={() => setIsOddsExpanded(!isOddsExpanded)}
              className="flex items-center justify-between px-2 py-1 bg-cyan-950/40 border border-cyan-500/30 rounded-lg mb-2 text-[9px] cursor-pointer active:opacity-75"
            >
              <div className="flex items-center gap-1">
                <span>{isOddsExpanded ? '▼' : '▶'} [ODDS]</span>
                {isOddsExpanded && <span className="text-cyan-200">{eventData.oddsDetails}</span>}
              </div>
              <span className="text-cyan-200 underline">[BET365 ↗]</span>
            </div>
          )}

          {/* Wireframe 70/30 Grid */}
          <div className={`flex gap-2 transition-all duration-200 ${isOddsExpanded ? 'h-[208px]' : 'h-[192px]'}`}>
            <div className="w-[66%] border border-cyan-400/60 rounded-xl relative flex flex-col justify-end p-2 bg-cyan-950/20">
              <div className="absolute inset-2 border border-dashed border-cyan-500/40 flex items-center justify-center text-[10px] text-cyan-400/60">
                [TALL FEATURED CONTENT OVERLAY]
              </div>
              <div className="relative z-10 bg-black/80 p-2 border border-cyan-500/40 rounded">
                <div className="text-[9.5px] font-bold text-white mb-1 line-clamp-2">
                  [HEADLINE: {activeStory.headline.slice(0, 42)}]
                </div>
                <div 
                  onClick={handleCtaClick}
                  className="bg-cyan-400 text-black font-bold text-[9px] py-1 text-center rounded cursor-pointer active:scale-95 transition-transform"
                >
                  {eventData.ctaTimeLabel}
                </div>
              </div>
            </div>

            <div className="w-[34%] border border-cyan-400/40 rounded-xl p-1.5 flex flex-col gap-1 text-[8.5px]">
              <div className="border-b border-cyan-500/30 pb-0.5 text-center font-bold">
                {eventData.eventType === 'news' ? 'UPDATES' : 'EVENTS'}
              </div>
              {eventData.stories.map((s, i) => (
                <div 
                  key={s.id} 
                  onClick={() => setActiveStoryIndex(i)}
                  className={`p-1 border rounded cursor-pointer active:opacity-75 ${i === activeStoryIndex ? 'border-cyan-400 bg-cyan-900/40' : 'border-cyan-500/20'}`}
                >
                  <div className="font-mono">{s.minute} {s.team}</div>
                  <div className="font-bold text-white">{s.lastName}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { themeStyle } = eventData;

  return (
    <div className="w-full select-none">
      {/* Widget Container with Dynamic Event Branding Frame */}
      <div 
        style={{
          borderColor: themeStyle.borderColor,
          boxShadow: `0 12px 40px rgba(0, 0, 0, 0.85), 0 0 28px ${themeStyle.glowColor}`
        }}
        className="w-full bg-slate-950/95 rounded-[22px] border-2 overflow-hidden flex flex-col relative transition-all duration-300"
      >
        {/* Top Header: Tournament/News Badge & Header Area */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-3 py-2 border-b border-white/10 flex items-center justify-between">
          {/* Logo & Event Title */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white/30 shadow-md bg-black shrink-0 flex items-center justify-center">
              <img
                src={eventData.logoUrl}
                alt={eventData.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span 
                style={{ color: themeStyle.accentColor }}
                className="text-[10px] font-black tracking-wider uppercase leading-none truncate"
              >
                {eventData.title}
              </span>
              <span className="text-[8px] text-white/60 tracking-wider uppercase font-semibold mt-0.5 truncate">
                {eventData.subtitle}
              </span>
            </div>
          </div>

          {/* Sports: Team Scores Pill | News: Real-Time Live Status Pill */}
          {eventData.eventType === 'sports' && eventData.homeTeam && eventData.awayTeam ? (
            <div 
              onClick={onOpenBetting}
              className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-black/75 border border-white/20 active:border-white/50 cursor-pointer transition-all active:scale-95 shadow-inner shrink-0"
              title="Click to view live betting options"
            >
              {/* Home Team */}
              <div className="flex items-center gap-1">
                <span className="text-xs">{eventData.homeTeam.flagOrLogo}</span>
                <span className="text-[11px] font-black text-white">{eventData.homeTeam.code}</span>
              </div>

              {/* Central Score */}
              <span 
                style={{ color: themeStyle.accentColor }}
                className="text-sm font-black font-mono tracking-wider px-0.5"
              >
                {eventData.homeTeam.score} : {eventData.awayTeam.score}
              </span>

              {/* Away Team */}
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-black text-white">{eventData.awayTeam.code}</span>
                <span className="text-xs">{eventData.awayTeam.flagOrLogo}</span>
              </div>
            </div>
          ) : (
            /* News Live Indicator Pill */
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-red-950/80 border border-red-500/50 shadow-inner shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[9px] font-black font-mono tracking-wider text-red-400 uppercase">
                LIVE {eventData.timeDisplay}
              </span>
            </div>
          )}
        </div>

        {/* Dedicated Betting & Odds Bar: Collapsible with height adaptation (Sports only; HIDDEN for News) */}
        {eventData.eventType === 'sports' && eventData.oddsLabel && (
          isOddsExpanded ? (
            /* EXPANDED ODDS BAR - Clean & Uncrowded single-line layout */
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-3 py-1.5 border-b border-white/10 flex items-center justify-between transition-all select-none">
              {/* Collapse button & clean odds text */}
              <div 
                onClick={() => setIsOddsExpanded(false)}
                className="flex items-center gap-2 cursor-pointer active:opacity-75 min-w-0"
                title="Collapse odds"
              >
                <div className="flex items-center gap-1 text-amber-400 shrink-0">
                  <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="text-[8.5px] uppercase font-black tracking-wider">ODDS</span>
                </div>
                
                <span className="text-[9px] font-mono font-bold text-amber-300 truncate">
                  {eventData.oddsDetails}
                </span>
              </div>

              {/* Clean External Link Icon Button */}
              <button
                onClick={onOpenBetting}
                className="flex items-center justify-center p-1 rounded-md bg-amber-400 text-black shadow active:scale-95 transition-all shrink-0 ml-2"
                title="Open live betting"
              >
                <ExternalLink className="w-3 h-3 stroke-[2.5]" />
              </button>
            </div>
          ) : (
            /* COLLAPSED ODDS BAR - Shorter height for widget */
            <div 
              onClick={() => setIsOddsExpanded(true)}
              className="bg-slate-950/90 px-3 py-1 border-b border-white/10 flex items-center justify-between cursor-pointer active:opacity-75 transition-all select-none"
              title="Expand odds"
            >
              <div className="flex items-center gap-1.5 text-amber-400">
                <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="text-[8.5px] uppercase font-black tracking-wider">ODDS</span>
              </div>
              <span className="text-[8px] text-white/40 font-mono tracking-tight">Tap to expand</span>
            </div>
          )
        )}

        {/* 70 / 30 Dual-Column Body with dynamic height */}
        <div className={`flex flex-row transition-all duration-200 ${isOddsExpanded ? 'h-[214px]' : 'h-[196px]'}`}>
          {/* LEFT 70% SECTION: TALL Featured Image with Overlaid Dark Gradient */}
          <div className="w-[66%] p-2.5 flex flex-col justify-end border-r border-white/10 relative overflow-hidden bg-slate-950 z-10">
            {/* Tall Background Media Container (Looping Video or Image) */}
            <div className="absolute inset-0 z-0">
              {activeStory.videoUrl ? (
                <video
                  key={activeStory.videoUrl}
                  src={activeStory.videoUrl}
                  poster={activeStory.clipImage}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={activeStory.clipImage}
                  alt={activeStory.headline}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Rich transparent dark gradient for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
            </div>

            {/* Top Badges over image (No '59m ago' badge for sports events) */}
            <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between pointer-events-none">
              {eventData.eventType === 'news' ? (
                <span className="bg-black/70 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-mono text-white/90 border border-white/15 pointer-events-auto">
                  {activeStory.timeAgo}
                </span>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <span 
                  style={{
                    backgroundColor: eventData.eventType === 'news' ? 'rgba(220, 38, 38, 0.95)' : 'rgba(220, 38, 38, 0.9)'
                  }}
                  className="text-white font-extrabold px-1.5 py-0.5 rounded text-[8px] tracking-wide"
                >
                  {eventData.eventType === 'news' ? `${activeStory.minute} DISPATCH` : `${activeStory.minute} HIGHLIGHT`}
                </span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                  }}
                  className="p-1 rounded-full bg-black/60 text-white/80 active:text-white backdrop-blur-sm border border-white/10 active:scale-90 transition-all"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-2.5 h-2.5" /> : <Volume2 className="w-2.5 h-2.5 text-white" />}
                </button>
              </div>
            </div>

            {/* Bottom Content Overlaid on Image with Gradient */}
            <div className="relative z-10 flex flex-col gap-1.5 pt-6">
              {/* Overlaid Headline */}
              <h4 className="text-[10.5px] font-black text-white leading-tight uppercase tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] line-clamp-2">
                {activeStory.headline}
              </h4>

              {/* Clean CTA Button: Navigates directly to the latest story in the event stack */}
              <button
                onClick={handleCtaClick}
                style={{ color: themeStyle.ctaTextColor }}
                className={`w-full py-1.5 px-3 rounded-xl bg-gradient-to-r ${themeStyle.ctaGradient} font-black text-[10.5px] uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all`}
              >
                <span>{eventData.ctaTimeLabel}</span>
              </button>
            </div>
          </div>

          {/* RIGHT 30% SECTION: Scrollable Events Feed with maintained inner padding */}
          <div className="w-[34%] bg-black/50 flex flex-col p-1.5 relative z-20 overflow-y-auto scrollbar-thin">
            {/* Header: "EVENTS" or "UPDATES" */}
            <div className="pb-1 mb-1 border-b border-white/10 flex items-center justify-between shrink-0">
              <span 
                style={{ color: themeStyle.accentColor }}
                className="text-[8.5px] uppercase tracking-wider font-extrabold"
              >
                {eventData.eventType === 'news' ? 'Updates' : 'Events'}
              </span>
            </div>

            {/* Scrollable Items List: Balanced inner padding on all sides, no redundant line */}
            <div className="flex flex-col gap-1 pr-0.5">
              {eventData.stories.map((story, index) => {
                const isSelected = activeStoryIndex === index;
                return (
                  <div
                    key={story.id}
                    onClick={() => setActiveStoryIndex(index)}
                    style={{
                      borderColor: isSelected ? themeStyle.accentColor : 'rgba(255,255,255,0.08)'
                    }}
                    className={`relative px-2 py-1.5 rounded-lg border text-left cursor-pointer transition-all duration-150 select-none ${
                      isSelected
                        ? 'bg-white/15 text-white shadow-md ring-1 ring-white/20'
                        : 'bg-white/5 text-white/70 active:scale-[0.98] active:bg-white/10'
                    }`}
                  >
                    {/* Top Row: Icon + Minute/Timestamp */}
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1 min-w-0">
                        {/* Compact icon container */}
                        <span className="w-3 h-3 flex items-center justify-center shrink-0">
                          {getEventBadge(story.type)}
                        </span>
                        <span 
                          style={{ color: isSelected ? themeStyle.accentColor : '#ffffff' }}
                          className="text-[8.5px] font-black font-mono tracking-tight whitespace-nowrap"
                        >
                          {story.minute}
                        </span>
                      </div>
                      <span className="text-[7px] font-bold text-white/60 shrink-0 uppercase bg-white/10 px-1 py-0.2 rounded font-mono leading-none">
                        {story.team}
                      </span>
                    </div>

                    {/* Bottom Row: Player last name or tactical source with consistent margins */}
                    <p className="text-[9px] font-extrabold text-white/95 leading-tight tracking-tight whitespace-nowrap pl-0">
                      {story.lastName}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
