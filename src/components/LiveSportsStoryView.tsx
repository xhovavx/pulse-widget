import React, { useState, useEffect, useMemo } from 'react';
import { 
  Heart, 
  MessageSquare, 
  X, 
  ExternalLink, 
  Lock, 
  Send,
  Sparkles
} from 'lucide-react';
import { SportsEventData, SportsStoryItem } from '../data/sportsEvents';

export const TARGET_EXTERNAL_URL = 'https://edition.cnn.com/sport/fifa-world-cup';

interface LiveSportsStoryViewProps {
  eventData: SportsEventData;
  initialSegment?: number;
  navTimestamp?: number;
  onClose: () => void;
  onUnlockToBrowser?: (url: string) => void;
  autoLoop?: boolean;
  isWireframe?: boolean;
}

interface StoryComment {
  id: string;
  author: string;
  handle: string;
  text: string;
  time: string;
  likes: string;
  replyCount: number;
  isVerified?: boolean;
}

const COMMENTS_BY_EVENT: Record<string, StoryComment[]> = {
  'fifa-world-cup': [
    { id: 'c1', author: 'Leo Messi Fan Club', handle: '@Leo10GOAT', text: 'Historic hat-trick in the World Cup Final! Forever the greatest to ever touch a football 🇦🇷🐐', time: '2m', likes: '14.2K', replyCount: 14, isVerified: true },
    { id: 'c2', author: 'Carlos Mendoza', handle: '@carlos_m', text: 'Enzo red card was completely unnecessary at 87 minutes, but what a heroic performance by the squad!', time: '6m', likes: '3.1K', replyCount: 8 },
    { id: 'c3', author: 'Futbol Tactics Daily', handle: '@tactics_hub', text: 'Yamal solo run was pure world-class wizardry. Spain has the future, but Argentina owns tonight.', time: '11m', likes: '5.8K', replyCount: 19, isVerified: true },
    { id: 'c4', author: 'Albiceleste NYC', handle: '@albiceleste_nyc', text: 'Buenos Aires is going to erupt all night! 4-1 at MetLife Stadium! 🏆🎉', time: '18m', likes: '1.9K', replyCount: 5 },
    { id: 'c5', author: 'Marciniak Watch', handle: '@ref_analysis', text: 'Both VAR decisions in the 47th minute were 100% textbook. Semi-automated offside cleared cleanly.', time: '25m', likes: '940', replyCount: 11 }
  ],
  'super-bowl-lx': [
    { id: 'c1', author: '12th Man Official', handle: '@12thManSeattle', text: 'KENNETH WALKER III SUPER BOWL MVP! That 22-yard touchdown run sealed immortality! 🏆🦅', time: '1m', likes: '9.4K', replyCount: 22, isVerified: true },
    { id: 'c2', author: 'NFL GameDay Prime', handle: '@NFLGameDay', text: 'Geno Smith went 24/29 with zero turnovers under maximum playoff blitz pressure. Masterclass.', time: '4m', likes: '7.2K', replyCount: 16, isVerified: true },
    { id: 'c3', author: 'New England Faithful', handle: '@PatsNation6', text: 'Proud of Drake Maye fighting through 4 quarters against the best defense in the NFL. We will be back.', time: '9m', likes: '2.4K', replyCount: 7 },
    { id: 'c4', author: 'Field Gulls Analysis', handle: '@FieldGulls', text: 'Witherspoon pick-six set the tone early in Q1 and New England never recovered their balance.', time: '15m', likes: '3.6K', replyCount: 9 },
    { id: 'c5', author: 'Pacific Northwest Pride', handle: '@PNWSports', text: 'Santa Clara is flying Seahawks blue and green! Championship parade Seattle on Tuesday! 🎊', time: '22m', likes: '1.2K', replyCount: 4 }
  ],
  'operation-epic-fury': [
    { id: 'c1', author: 'CENTCOM Newsroom', handle: '@CENTCOM_Press', text: 'Operational update: Precision kinetic ordnance deployed against designated C4I nodes in central sector.', time: '3m', likes: '18.9K', replyCount: 31, isVerified: true },
    { id: 'c2', author: 'Defense & Naval Watch', handle: '@NavalWatcher', text: 'Coordinated salvo of 120+ Tomahawk cruise missiles from Persian Gulf CSG represents unprecedented saturation.', time: '7m', likes: '8.4K', replyCount: 18, isVerified: true },
    { id: 'c3', author: 'AeroIntel Global', handle: '@AeroIntel', text: 'FAA and ICAO emergency NOTAM rerouting all commercial aviation away from Strait of Hormuz corridors.', time: '14m', likes: '4.7K', replyCount: 12 },
    { id: 'c4', author: 'Strategic Defense Institute', handle: '@StratDefInst', text: 'THAAD and Patriot regional nodes in Bahrain/Qatar logged clean kinetic intercepts of MRBM retaliation.', time: '21m', likes: '6.1K', replyCount: 24, isVerified: true },
    { id: 'c5', author: 'Geneva Diplomatic Brief', handle: '@GenevaBrief', text: 'UN Security Council emergency session scheduled for 18:00 CET following initial 100-hour operational phase.', time: '30m', likes: '3.3K', replyCount: 9 }
  ]
};

export const LiveSportsStoryView: React.FC<LiveSportsStoryViewProps> = ({
  eventData,
  initialSegment,
  navTimestamp,
  onClose,
  onUnlockToBrowser,
  autoLoop = true,
  isWireframe = false
}) => {
  // Chronological timeline: Earliest / oldest on FAR LEFT (index 0), latest / most recent on FAR RIGHT (index N - 1)
  const stories: SportsStoryItem[] = useMemo(
    () => [...eventData.stories].reverse(),
    [eventData.stories]
  );

  // Default to the LATEST (most recent) story in the event stack (rightmost item in timeline)
  const [activeSegment, setActiveSegment] = useState<number>(() => {
    if (typeof initialSegment === 'number' && initialSegment >= 0 && initialSegment < stories.length) {
      return initialSegment;
    }
    return Math.max(0, stories.length - 1);
  });
  const [progress, setProgress] = useState(0);
  const [likedStories, setLikedStories] = useState<Record<string, boolean>>({});
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  // Navigate directly to target segment when initialSegment or navTimestamp updates
  useEffect(() => {
    if (typeof initialSegment === 'number' && initialSegment >= 0 && initialSegment < stories.length) {
      setActiveSegment(initialSegment);
      setProgress(0);
    }
  }, [initialSegment, navTimestamp, stories.length]);

  // When switching events, default to the latest story in the stack
  useEffect(() => {
    setActiveSegment(Math.max(0, stories.length - 1));
    setProgress(0);
  }, [eventData.id, stories.length]);

  const currentStory = stories[activeSegment] || stories[0];
  const isCurrentLiked = !!likedStories[currentStory.id];

  const currentComments: StoryComment[] = 
    COMMENTS_BY_EVENT[eventData.id] || COMMENTS_BY_EVENT['fifa-world-cup'];

  // Story progression timer (paused when comments sheet is open)
  useEffect(() => {
    if (isCommentsOpen) return;

    setProgress(0);
    const duration = 5000;
    const intervalTime = 50;
    const totalSteps = duration / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setProgress((step / totalSteps) * 100);

      if (step >= totalSteps) {
        clearInterval(timer);
        if (activeSegment < stories.length - 1) {
          setActiveSegment((prev) => prev + 1);
        } else {
          if (autoLoop) {
            setActiveSegment(0);
          } else {
            onClose();
          }
        }
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [activeSegment, stories.length, autoLoop, onClose, isCommentsOpen]);

  const handlePrev = () => {
    if (activeSegment > 0) {
      setActiveSegment(prev => prev - 1);
      setProgress(0);
    }
  };

  const handleNext = () => {
    if (activeSegment < stories.length - 1) {
      setActiveSegment(prev => prev + 1);
      setProgress(0);
    } else {
      if (autoLoop) {
        setActiveSegment(0);
        setProgress(0);
      } else {
        onClose();
      }
    }
  };

  const handleToggleLike = () => {
    setLikedStories(prev => ({
      ...prev,
      [currentStory.id]: !prev[currentStory.id]
    }));
  };

  const toggleCommentLike = (commentId: string) => {
    // Favoriting does NOT require device authentication/unlock!
    setLikedComments(prev => ({
      ...prev,
      [commentId]: !prev[commentId]
    }));
  };

  const handleCommentUnlock = () => {
    // Commenting or replying requires device unlock authentication
    if (onUnlockToBrowser) {
      onUnlockToBrowser(eventData.externalCoverageUrl || TARGET_EXTERNAL_URL);
    }
  };

  // =========================================================================
  // UNIVERSAL WIREFRAME MODE RENDERING
  // =========================================================================
  if (isWireframe) {
    return (
      <div className="relative w-full h-full bg-slate-950 text-cyan-300 font-mono overflow-hidden flex flex-col justify-between select-none p-3.5 border-2 border-cyan-400/80 rounded-[38px] shadow-[inset_0_0_30px_rgba(34,211,238,0.2)]">
        {/* Wireframe Blueprint Grid Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(34,211,238,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.3) 1px, transparent 1px)`,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Tap Left / Right targets for story navigation */}
        <div className="absolute inset-0 flex z-10">
          <div onClick={handlePrev} className="w-[35%] h-full cursor-pointer" title="Previous story" />
          <div onClick={handleNext} className="w-[65%] h-full cursor-pointer" title="Next story" />
        </div>

        {/* Top Wireframe Progress Bar & Header */}
        <div className="relative z-20 pt-10 flex flex-col gap-2.5">
          {/* Wireframe Segmented Progress Bar */}
          <div className="flex items-center gap-1.5 w-full">
            {stories.map((s, idx) => (
              <div key={s.id} className="h-1.5 flex-1 bg-cyan-950 border border-cyan-500/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-75"
                  style={{
                    width:
                      idx < activeSegment
                        ? '100%'
                        : idx === activeSegment
                        ? `${progress}%`
                        : '0%'
                  }}
                />
              </div>
            ))}
          </div>

          {/* Wireframe Header Bar */}
          <div className="flex items-center justify-between border-b border-cyan-500/40 pb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 border border-dashed border-cyan-400 flex items-center justify-center text-[9px] text-cyan-300">
                AV
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-wider text-cyan-200">
                  {eventData.title}
                </span>
                <span className="text-[8px] text-cyan-400/80">
                  [STORY {activeSegment + 1}/{stories.length}] · {currentStory.minute}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-md border border-cyan-400/60 bg-cyan-950/80 text-cyan-300 active:scale-90 transition-transform"
              title="Close wireframe view"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Central Wireframe Media Canvas */}
        <div className="relative z-10 flex-1 my-3 border border-dashed border-cyan-500/40 rounded-2xl flex flex-col items-center justify-center bg-cyan-950/15 p-4 text-center">
          <div className="text-[10px] text-cyan-400 font-bold mb-1">
            [IMMERSIVE 9:16 VERTICAL CANVAS]
          </div>
          <div className="text-[8.5px] text-cyan-300/70 max-w-[200px]">
            Silent looping clip: {currentStory.type.toUpperCase()}
          </div>
          <div className="mt-4 flex items-center gap-6 text-[8px] text-cyan-500">
            <span>◀ TAP PREV</span>
            <span>TAP NEXT ▶</span>
          </div>
        </div>

        {/* Bottom Wireframe Content Overlay */}
        <div className="relative z-20 flex flex-col gap-2 border border-cyan-500/40 rounded-xl p-3 bg-slate-950/90">
          <div className="flex items-center gap-2 text-[9px]">
            <span className="border border-cyan-400 px-1.5 py-0.5 rounded text-cyan-300 font-bold">
              {currentStory.minute}
            </span>
            <span className="text-cyan-400/80">{currentStory.team}</span>
          </div>

          <div className="text-[11px] font-bold text-white line-clamp-2">
            [HEADLINE: {currentStory.headline}]
          </div>

          {/* Wireframe Social Proof & Action Bar */}
          <div className="flex items-center justify-between pt-1 border-t border-cyan-500/30">
            <div className="flex items-center gap-2">
              {/* Wireframe Heart Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleLike();
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] active:scale-95 transition-all ${
                  isCurrentLiked
                    ? 'border-rose-400 bg-rose-950/60 text-rose-300 font-bold'
                    : 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300'
                }`}
              >
                <Heart className={`w-3 h-3 ${isCurrentLiked ? 'fill-rose-400 text-rose-400' : 'fill-none'}`} />
                <span>{isCurrentLiked ? 'LIKED' : currentStory.likes}</span>
              </button>

              {/* Wireframe Comments Trigger */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsCommentsOpen(true);
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-cyan-500/50 bg-cyan-950/40 text-[10px] text-cyan-300 active:scale-95 transition-all"
              >
                <MessageSquare className="w-3 h-3 fill-none" />
                <span>{currentStory.comments}</span>
              </button>
            </div>

            <button
              onClick={() => onUnlockToBrowser && onUnlockToBrowser(eventData.externalCoverageUrl || TARGET_EXTERNAL_URL)}
              className="border border-cyan-400 bg-cyan-400 text-black px-2.5 py-1 rounded-lg text-[9.5px] font-bold flex items-center gap-1 active:scale-95 transition-all"
            >
              <span>[COVERAGE ↗]</span>
            </button>
          </div>
        </div>

        {/* Wireframe Comments Backdrop Overlay */}
        <div 
          onClick={() => setIsCommentsOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm z-30 transition-opacity duration-300 ${
            isCommentsOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* Wireframe Comments Bottom Sheet with Smooth Slide In / Slide Out */}
        <div 
          onClick={(e) => e.stopPropagation()}
          className={`absolute inset-x-0 bottom-0 h-[80%] z-40 bg-slate-950 border-t-2 border-cyan-400 rounded-t-[28px] p-3.5 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
            isCommentsOpen ? 'translate-y-0 pointer-events-auto' : 'translate-y-full pointer-events-none'
          }`}
        >
          <div className="w-10 h-1 bg-cyan-500/50 rounded-full mx-auto mb-2" />
          <div className="flex items-center justify-between pb-2 border-b border-cyan-500/30 mb-2">
            <span className="text-[11px] font-bold text-cyan-300">
              [COMMENTS: {currentStory.comments}]
            </span>
            <button 
              onClick={() => setIsCommentsOpen(false)}
              className="p-1 border border-cyan-500/50 rounded text-cyan-300 active:scale-90"
            >
              <X className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col gap-2 py-1 text-[9px]">
            {currentComments.map((c) => (
              <div key={c.id} className="border border-cyan-500/30 p-2 rounded bg-cyan-950/20">
                <div className="flex justify-between font-bold text-cyan-200 mb-0.5">
                  <span>{c.handle}</span>
                  <span className="text-cyan-500">{c.time}</span>
                </div>
                <div className="text-white/80">{c.text}</div>
                <div className="flex items-center gap-3 mt-1.5 text-[8.5px] text-cyan-400">
                  <span onClick={handleCommentUnlock} className="cursor-pointer active:underline font-bold">Reply</span>
                  <span onClick={handleCommentUnlock} className="cursor-pointer opacity-70">· {c.replyCount} replies</span>
                  <span 
                    onClick={() => toggleCommentLike(c.id)}
                    className="ml-auto cursor-pointer active:scale-90 flex items-center gap-0.5"
                  >
                    <Heart className={`w-2.5 h-2.5 ${likedComments[c.id] ? 'fill-rose-400 text-rose-400' : 'fill-none'}`} />
                    {likedComments[c.id] ? 'Liked' : c.likes}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Wireframe Comment Input Bar in Disabled State with Hint */}
          <div 
            onClick={handleCommentUnlock}
            className="mt-2 p-2 border border-dashed border-cyan-400 rounded-full bg-cyan-950/40 flex items-center justify-between text-[9px] cursor-pointer active:scale-[0.98] transition-transform text-cyan-200/60 font-medium select-none"
            title="Unlock to comment"
          >
            <div className="flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-cyan-400/60 shrink-0" />
              <span>Unlock to comment...</span>
            </div>
            <Send className="w-3 h-3 text-cyan-400/40" />
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // HIGH-FIDELITY IMMERSIVE STORY VIEW RENDERING
  // =========================================================================
  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col justify-between select-none">
      {/* Background Media: Looping Video Clip or High-Resolution Visual */}
      {currentStory.videoUrl ? (
        <video
          key={currentStory.videoUrl}
          src={currentStory.videoUrl}
          poster={currentStory.clipImage}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover filter brightness-95 transition-opacity duration-300"
        />
      ) : (
        <img
          src={currentStory.clipImage}
          alt={currentStory.headline}
          className="absolute inset-0 w-full h-full object-cover filter brightness-95 transition-opacity duration-300"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-transparent to-black/95 pointer-events-none" />

      {/* Tap Left / Right targets for story navigation */}
      <div className="absolute inset-0 flex z-10">
        <div onClick={handlePrev} className="w-[35%] h-full cursor-pointer" title="Previous clip" />
        <div onClick={handleNext} className="w-[65%] h-full cursor-pointer" title="Next clip" />
      </div>

      {/* Top Segmented Progress Bar: 5 Segments, Padded down below camera punch hole */}
      <div className="relative z-20 pt-12 px-3.5 flex flex-col gap-2.5">
        {/* Segmented Progress Bars */}
        <div className="flex items-center gap-1.5 w-full">
          {stories.map((s, idx) => (
            <div key={s.id} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-white transition-all duration-75"
                style={{
                  width:
                    idx < activeSegment
                      ? '100%'
                      : idx === activeSegment
                      ? `${progress}%`
                      : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Header Bar with Official Event Avatar & Clean Close Button */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full overflow-hidden border border-white/50 bg-black shrink-0 shadow">
              <img
                src={eventData.logoUrl}
                alt={eventData.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[11px] font-extrabold text-white leading-none shadow">
                {eventData.title}
              </span>
              <span className="text-[9px] text-white/70 tracking-wide mt-0.5">
                {eventData.subtitle} · {eventData.eventType === 'news' ? 'Live Dispatch' : 'Live Moments'}
              </span>
            </div>
          </div>

          {/* Clean Close X Button (No swipe-down pill button, touch-friendly active state) */}
          <div className="flex items-center">
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/60 text-white/90 active:bg-black/95 backdrop-blur-md border border-white/10 active:scale-90 transition-all"
              title="Close story"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Content Area: Bold headline, interactive social proof icons, Full Coverage action */}
      <div className="relative z-20 p-5 pb-8 flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <span className="bg-red-600 text-white font-black text-[8.5px] px-2 py-0.5 rounded tracking-wide uppercase">
            {currentStory.minute}
          </span>
          <span className="text-[10px] text-white/70 font-mono">
            {currentStory.timeAgo}
          </span>
        </div>

        <h2 className="text-lg font-black text-white leading-tight uppercase tracking-tight drop-shadow-md">
          {currentStory.headline}
        </h2>
        
        <p className="text-[11px] text-white/80 line-clamp-2 leading-relaxed drop-shadow">
          {currentStory.subtext}
        </p>

        {/* Social Proof with Heart & Comment Outline Defaults + Touch Interactions */}
        <div className="flex items-center justify-between pt-2 border-t border-white/15">
          <div className="flex items-center gap-2 text-white text-xs">
            {/* Heart Icon: Defaults to Outline, Toggles to Filled Rose on Tap */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleToggleLike();
              }}
              className={`w-[74px] flex items-center justify-center gap-1.5 py-1 rounded-full border shrink-0 transition-all active:scale-90 ${
                isCurrentLiked
                  ? 'bg-rose-950/70 border-rose-500/60 text-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.3)]'
                  : 'bg-black/50 backdrop-blur-md border-white/15 text-white/90 active:bg-white/10'
              }`}
              title={isCurrentLiked ? 'Unlike' : 'Like'}
            >
              <Heart 
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  isCurrentLiked 
                    ? 'fill-rose-500 text-rose-500 stroke-rose-500 scale-110' 
                    : 'fill-none stroke-current'
                }`} 
              />
              <span className="text-[11px] font-bold font-mono text-center">
                {currentStory.likes}
              </span>
            </button>

            {/* Comment Icon: Defaults to Outline, Slides Up Bottom Sheet on Tap */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsCommentsOpen(true);
              }}
              className={`w-[74px] flex items-center justify-center gap-1.5 py-1 rounded-full border shrink-0 transition-all active:scale-90 ${
                isCommentsOpen
                  ? 'bg-sky-950/70 border-sky-400/60 text-sky-400'
                  : 'bg-black/50 backdrop-blur-md border-white/15 text-white/90 active:bg-white/10'
              }`}
              title="View comments"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-none stroke-current" />
              <span className="text-[11px] font-bold font-mono text-center">
                {currentStory.comments}
              </span>
            </button>
          </div>

          {/* Full Coverage Action Button */}
          <button
            onClick={() => {
              if (onUnlockToBrowser) {
                onUnlockToBrowser(eventData.externalCoverageUrl || TARGET_EXTERNAL_URL);
              }
            }}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-black font-extrabold text-[11px] shadow active:bg-slate-200 active:scale-95 transition-all"
          >
            <span>{eventData.eventType === 'news' ? 'Live Coverage' : 'Full Coverage'}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* NATIVE SLIDING COMMENTS BOTTOM SHEET (Slide-In / Slide-Out Animations)    */}
      {/* ========================================================================= */}
      {/* Backdrop overlay: tap outside to close downwards */}
      <div 
        onClick={() => setIsCommentsOpen(false)}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm z-30 transition-opacity duration-300 ${
          isCommentsOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Comments Drawer: Slides In from Bottom Upwards / Slides Out Downwards */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className={`absolute inset-x-0 bottom-0 h-[80%] z-40 bg-slate-950/98 backdrop-blur-2xl border-t border-white/20 rounded-t-[32px] p-4 flex flex-col shadow-[0_-20px_50px_rgba(0,0,0,0.95)] transition-transform duration-300 ease-out ${
          isCommentsOpen ? 'translate-y-0 pointer-events-auto' : 'translate-y-full pointer-events-none'
        }`}
      >
        {/* Top Sheet Drag Handle Pill */}
        <div className="w-11 h-1.5 bg-white/30 rounded-full mx-auto mb-2 shrink-0" />

        {/* Sheet Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-extrabold text-white tracking-tight">Comments</span>
            <span className="text-[10px] font-mono font-bold bg-white/10 text-white/70 px-2 py-0.5 rounded-full">
              {currentStory.comments}
            </span>
          </div>

          <button
            onClick={() => setIsCommentsOpen(false)}
            className="p-1.5 rounded-full bg-white/10 text-white/80 active:bg-white/25 active:scale-90 transition-all"
            title="Close comments"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Scrollable Comments Thread */}
        <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 divide-y divide-white/5">
          {currentComments.map((comment) => (
            <div key={comment.id} className="pt-2.5 first:pt-0 flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 font-black text-[10px] flex items-center justify-center shrink-0 shadow">
                {comment.author.charAt(0)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[11px] font-bold text-white truncate">
                    {comment.author}
                  </span>
                  {comment.isVerified && (
                    <Sparkles className="w-2.5 h-2.5 text-sky-400 shrink-0" />
                  )}
                  <span className="text-[9.5px] font-mono text-white/40">
                    {comment.time}
                  </span>
                </div>

                <p className="text-[11px] text-white/85 leading-relaxed break-words">
                  {comment.text}
                </p>

                {/* Comment Actions: Reply + Reply Count (trigger unlock) & Favorite Heart (does NOT require unlock) */}
                <div className="flex items-center justify-between mt-1.5 text-[9px] text-white/50">
                  <div className="flex items-center gap-2">
                    <span 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCommentUnlock();
                      }}
                      className="active:text-white cursor-pointer font-bold text-white/75"
                    >
                      Reply
                    </span>
                    <span 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCommentUnlock();
                      }}
                      className="active:text-white cursor-pointer text-white/45"
                    >
                      · {comment.replyCount} replies
                    </span>
                  </div>

                  {/* Tapping fav adds fav without requiring authentication */}
                  <span 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCommentLike(comment.id);
                    }}
                    className={`flex items-center gap-1 cursor-pointer transition-colors active:scale-90 ${
                      likedComments[comment.id] ? 'text-rose-400 font-bold' : 'text-white/50 active:text-rose-400'
                    }`}
                  >
                    <Heart className={`w-2.5 h-2.5 ${likedComments[comment.id] ? 'fill-rose-500 text-rose-500' : 'fill-none'}`} />
                    {likedComments[comment.id] ? 'Liked' : comment.likes}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Comment Input in Disabled State with Hint: "Unlock to comment" */}
        <div className="pt-2 border-t border-white/10 shrink-0">
          <div
            onClick={handleCommentUnlock}
            className="w-full py-2.5 px-3.5 rounded-full bg-white/10 border border-white/15 flex items-center justify-between text-white/50 active:bg-white/15 active:scale-[0.99] transition-all cursor-pointer shadow-inner"
            title="Unlock to comment"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Lock className="w-3.5 h-3.5 text-white/40 shrink-0" />
              <span className="text-[11px] font-medium text-white/50 truncate select-none">
                Unlock to comment...
              </span>
            </div>

            <Send className="w-3.5 h-3.5 text-white/30 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
};
