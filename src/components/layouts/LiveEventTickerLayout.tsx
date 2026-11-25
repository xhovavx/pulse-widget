import React, { useState } from 'react';
import { MOCK_LIVE_MATCH } from '../../data/mockData';
import { OEMThemeConfig, TickerInteractionState, EdgeCaseState, EventFeedItem } from '../../types/widget';
import { 
  Play, 
  Trophy, 
  WifiOff, 
  Image as ImageIcon, 
  X, 
  ShieldAlert, 
  Flame,
  Heart,
  MessageSquare
} from 'lucide-react';

interface LiveEventTickerLayoutProps {
  theme: OEMThemeConfig;
  edgeCases: EdgeCaseState;
  onOpenStory: () => void;
  onSimulateUnlock: (destination: string) => void;
  onInteraction: () => void;
}

export const LiveEventTickerLayout: React.FC<LiveEventTickerLayoutProps> = ({
  theme,
  edgeCases,
  onOpenStory,
  onSimulateUnlock,
  onInteraction
}) => {
  const [internalState, setInternalState] = useState<TickerInteractionState>('watch');
  const [selectedFeedItem, setSelectedFeedItem] = useState<EventFeedItem | null>(null);
  const match = MOCK_LIVE_MATCH;

  // State 2: Read - Tap event in feed
  const handleEventFeedClick = (item: EventFeedItem) => {
    onInteraction();
    if (selectedFeedItem?.id === item.id) {
      setSelectedFeedItem(null);
      setInternalState('watch');
    } else {
      setSelectedFeedItem(item);
      setInternalState('read');
    }
  };

  // State 3: Check Odds - Tap score
  const handleScoreClick = () => {
    if (edgeCases.oddsRestricted) return;
    onInteraction();
    setInternalState(prev => (prev === 'odds' ? 'watch' : 'odds'));
  };

  // State 4: Immerse - CTA Click
  const handleWatchNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteraction();
    setInternalState('immerse');
    onOpenStory();
  };

  const getEventIcon = (type: EventFeedItem['type']) => {
    switch (type) {
      case 'goal':
        return <span className="text-[12px] leading-none">⚽</span>;
      case 'card-red':
        return <span className="inline-block w-2.5 h-3.5 bg-red-600 rounded-sm shadow-sm" />;
      case 'card-yellow':
        return <span className="inline-block w-2.5 h-3.5 bg-yellow-400 rounded-sm shadow-sm" />;
      case 'var':
        return <span className="text-[9px] font-black bg-blue-600 text-white px-1 py-0.5 rounded">VAR</span>;
      default:
        return <Flame className="w-3 h-3 text-amber-400" />;
    }
  };

  return (
    <div className="w-full flex flex-col justify-end h-full select-none">
      {/* State Indicator pill (Slide 19: Four states on the lock screen) */}
      <div className="flex items-center justify-between px-2 mb-2 text-xs">
        <span className="text-[10px] tracking-wider uppercase font-semibold text-white/60">
          Layout 4: Live Event & Sports Ticker
        </span>
        <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10 text-[10px]">
          <span className="text-white/40">State:</span>
          <span className="font-bold text-amber-400 uppercase tracking-wider">
            {internalState}
          </span>
        </div>
      </div>

      {/* Main Partner-Framed Container */}
      <div
        style={{
          borderRadius: theme.borderRadius,
          borderColor: edgeCases.noSponsor ? 'rgba(255,255,255,0.15)' : theme.borderColor,
          boxShadow: edgeCases.noSponsor 
            ? '0 12px 36px rgba(0, 0, 0, 0.6)' 
            : `0 12px 36px rgba(0, 0, 0, 0.6), 0 0 20px ${theme.glowColor}`
        }}
        className="w-full bg-slate-900/95 border-2 backdrop-blur-2xl overflow-hidden flex flex-col relative transition-all duration-300"
      >
        {/* Offline Badge Fallback (Slide 21: No Network Edge Case) */}
        {edgeCases.isOffline && (
          <div className="bg-amber-600/90 text-white text-[10px] font-semibold px-2 py-0.5 flex items-center justify-center gap-1 backdrop-blur-sm z-30">
            <WifiOff className="w-3 h-3" />
            <span>Offline — Updated {match.updatedAgo}</span>
          </div>
        )}

        {/* Top Scoreboard Strip */}
        <div className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-3 py-2 border-b border-white/10 flex items-center justify-between">
          {/* Tournament Badge & Partner Branding */}
          <div className="flex items-center gap-1.5">
            {!edgeCases.noSponsor && (
              <div 
                style={{ background: theme.badgeBg, color: theme.badgeTextColor }}
                className="w-6 h-6 rounded-md flex items-center justify-center font-black text-[10px] shadow-sm shrink-0"
              >
                <Trophy className="w-3.5 h-3.5" />
              </div>
            )}
            <div className="flex flex-col">
              <span className="text-[10px] font-extrabold tracking-wider text-white uppercase leading-none">
                {edgeCases.noSponsor ? 'Live Sports' : match.competitionName}
              </span>
              <span className="text-[8px] text-white/50 tracking-wide mt-0.5">
                {edgeCases.noSponsor ? 'Partner Feed' : theme.partnerBrand}
              </span>
            </div>
          </div>

          {/* Interactive Score Area (Slide 19: Tap score to reveal odds) */}
          <div
            onClick={handleScoreClick}
            className={`flex items-center gap-2 px-3 py-1 rounded-xl bg-black/60 border border-white/15 transition-all ${
              edgeCases.oddsRestricted 
                ? 'cursor-default' 
                : 'cursor-pointer hover:bg-black/90 active:scale-95'
            }`}
            title={edgeCases.oddsRestricted ? 'Odds restricted by local regulations' : 'Tap score to toggle odds'}
          >
            {/* Home Team */}
            <span className="text-xs font-bold text-white tracking-wide">
              {match.homeTeam.code}
            </span>

            {/* Score Display */}
            <span className="text-sm font-black text-amber-400 font-mono tracking-wider px-1">
              {match.homeTeam.score} : {match.awayTeam.score}
            </span>

            {/* Away Team */}
            <span className="text-xs font-bold text-white tracking-wide">
              {match.awayTeam.code}
            </span>
          </div>

          {/* Live Minute Status Indicator */}
          <div className="flex items-center gap-1">
            {edgeCases.matchEnded ? (
              <span className="bg-slate-700 text-white/90 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                Final
              </span>
            ) : (
              <span className="bg-red-600/90 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {match.matchMinute}
              </span>
            )}
          </div>
        </div>

        {/* State 3: Check Odds Revealed Overlay Strip (Slide 19 & 25) */}
        {internalState === 'odds' && !edgeCases.oddsRestricted && (
          <div className="bg-gradient-to-r from-amber-500/20 via-slate-900 to-amber-500/20 px-3 py-2 border-b border-amber-400/30 flex items-center justify-between animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider">
                Match Odds (1 / X / 2)
              </span>
              <span className="text-[8px] text-white/50">Tap odds to unlock betting partner</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onSimulateUnlock(`Bet on ${match.homeTeam.name} (${match.homeTeam.odds})`)}
                className="bg-black/80 hover:bg-amber-500 hover:text-black border border-white/20 px-2 py-1 rounded text-center transition-all group"
              >
                <div className="text-[8px] text-white/60 group-hover:text-black font-semibold">1</div>
                <div className="text-[10px] font-bold text-amber-400 group-hover:text-black">{match.homeTeam.odds}</div>
              </button>

              <button
                onClick={() => onSimulateUnlock(`Bet on Draw (${match.drawOdds})`)}
                className="bg-black/80 hover:bg-amber-500 hover:text-black border border-white/20 px-2 py-1 rounded text-center transition-all group"
              >
                <div className="text-[8px] text-white/60 group-hover:text-black font-semibold">X</div>
                <div className="text-[10px] font-bold text-amber-400 group-hover:text-black">{match.drawOdds}</div>
              </button>

              <button
                onClick={() => onSimulateUnlock(`Bet on ${match.awayTeam.name} (${match.awayTeam.odds})`)}
                className="bg-black/80 hover:bg-amber-500 hover:text-black border border-white/20 px-2 py-1 rounded text-center transition-all group"
              >
                <div className="text-[8px] text-white/60 group-hover:text-black font-semibold">2</div>
                <div className="text-[10px] font-bold text-amber-400 group-hover:text-black">{match.awayTeam.odds}</div>
              </button>

              <button
                onClick={() => setInternalState('watch')}
                className="p-1 rounded bg-white/10 hover:bg-white/20 text-white/60 ml-1"
                title="Dismiss odds"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Odds Restricted Indicator Banner (Slide 21: Odds Not Available) */}
        {edgeCases.oddsRestricted && (
          <div className="bg-slate-800/80 px-2.5 py-1 text-[9px] text-white/60 flex items-center gap-1 border-b border-white/5">
            <ShieldAlert className="w-3 h-3 text-slate-400" />
            <span>Betting odds disabled for your regional jurisdiction.</span>
          </div>
        )}

        {/* Middle Body: 2-Column Split (Media + Headline on Left 65%, Events Ticker Feed on Right 35%) */}
        <div className="flex flex-row h-[190px]">
          {/* Left Column: Media / Clip & Headline & Watch Now CTA */}
          <div className="w-[65%] p-3 flex flex-col justify-between border-r border-white/10 relative">
            {/* Visual Header / Silent Looping Clip */}
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-white/10 mb-2">
              <img
                src={match.fallbackImageUrl}
                alt={match.headline}
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              {/* Looping video / fallback indicator (Slide 21) */}
              <div className="absolute top-1.5 left-1.5">
                {edgeCases.videoFails ? (
                  <span className="flex items-center gap-1 bg-black/75 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-semibold text-white/80 border border-white/10">
                    <ImageIcon className="w-2.5 h-2.5 text-amber-400" /> Still Frame
                  </span>
                ) : (
                  <span className="flex items-center gap-1 bg-black/75 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-semibold text-white/80 border border-white/10">
                    <Play className="w-2.5 h-2.5 text-red-500 fill-red-500" /> Silent Clip
                  </span>
                )}
              </div>

              <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between">
                <span className="text-[9px] text-white/80 font-mono">
                  {match.updatedAgo}
                </span>
                <span className="text-[9px] bg-red-600/90 text-white font-bold px-1.5 py-0.5 rounded">
                  89' Clip
                </span>
              </div>
            </div>

            {/* Headline */}
            <div className="flex-1">
              <h4 className="text-xs font-black text-white leading-tight line-clamp-2">
                {edgeCases.matchEnded 
                  ? 'FINAL: ARGENTINA 4-1 SPAIN. MESSI LIFTS WORLD CUP!'
                  : match.headline}
              </h4>
            </div>

            {/* CTA Button (Slide 19 & 22: "WATCH NOW CTA", triggers full-screen locked Story View) */}
            <div className="pt-2 mt-auto border-t border-white/10 flex items-center justify-between">
              <button
                onClick={handleWatchNow}
                style={{
                  backgroundColor: edgeCases.noSponsor ? '#ffffff' : theme.ctaBg,
                  color: edgeCases.noSponsor ? '#000000' : theme.ctaTextColor
                }}
                className="w-full py-1.5 px-3 rounded-lg text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg hover:brightness-110 active:scale-95 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{edgeCases.matchEnded ? 'Match Recap' : 'Watch Now'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Events Feed (Slide 22: Goals, cards and VAR icons with timestamps) */}
          <div className="w-[35%] bg-black/40 flex flex-col p-2 overflow-y-auto">
            <div className="pb-1 mb-1.5 border-b border-white/10 flex items-center justify-between">
              <span className="text-[8px] uppercase tracking-wider font-extrabold text-white/50">
                Key Events
              </span>
              <span className="text-[8px] text-amber-400 font-bold">Tap to read</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {match.events.map((event, idx) => {
                const isSelected = selectedFeedItem?.id === event.id;
                const isLatest = idx === 0;

                return (
                  <div
                    key={event.id}
                    onClick={() => handleEventFeedClick(event)}
                    className={`p-1.5 rounded-lg border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white/20 border-white text-white'
                        : isLatest
                        ? 'bg-white/10 border-white/20 text-white/90 hover:bg-white/15'
                        : 'bg-black/30 border-white/5 text-white/70 hover:bg-black/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <div className="flex items-center gap-1">
                        {getEventIcon(event.type)}
                        <span className="text-[9px] font-black font-mono text-amber-400">
                          {event.minute}
                        </span>
                      </div>
                      <span className="text-[8px] font-bold text-white/60">
                        {event.team}
                      </span>
                    </div>

                    <p className="text-[9px] font-semibold leading-tight line-clamp-1">
                      {event.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* State 2: Read Modal / Pop-out in Feed (Slide 19: Tap event for bigger image & longer text, tap again to revert) */}
        {internalState === 'read' && selectedFeedItem && (
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl p-3.5 z-40 flex flex-col justify-between animate-in fade-in zoom-in-95 duration-200">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                <div className="flex items-center gap-1.5">
                  {getEventIcon(selectedFeedItem.type)}
                  <span className="text-xs font-black text-amber-400 font-mono">
                    {selectedFeedItem.minute}
                  </span>
                  <span className="text-xs font-bold text-white">
                    {selectedFeedItem.title}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedFeedItem(null);
                    setInternalState('watch');
                  }}
                  className="p-1 rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {selectedFeedItem.imageUrl && (
                <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black mb-2 border border-white/10">
                  <img
                    src={selectedFeedItem.imageUrl}
                    alt={selectedFeedItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="text-xs text-white/80 leading-relaxed">
                {selectedFeedItem.description}
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/60 text-xs">
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-400" />
                  {selectedFeedItem.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                  {selectedFeedItem.comments}
                </span>
              </div>

              <button
                onClick={() => {
                  setSelectedFeedItem(null);
                  setInternalState('watch');
                }}
                className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-[11px] font-semibold text-white"
              >
                Back to Feed
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
