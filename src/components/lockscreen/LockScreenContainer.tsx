import React, { useState, useEffect } from 'react';
import { 
  Wifi, 
  BatteryMedium, 
  Fingerprint, 
  Camera, 
  Flashlight, 
  Lock, 
  Unlock, 
  ChevronUp
} from 'lucide-react';
import { OEMThemeConfig, WidgetLayoutMode, EdgeCaseState } from '../../types/widget';
import { HeroCardLayout } from '../layouts/HeroCardLayout';
import { UnfoldingTimelineLayout } from '../layouts/UnfoldingTimelineLayout';
import { CompactCarouselLayout } from '../layouts/CompactCarouselLayout';
import { LiveEventTickerLayout } from '../layouts/LiveEventTickerLayout';
import { FullScreenStoryView } from '../story/FullScreenStoryView';

interface LockScreenContainerProps {
  layoutMode: WidgetLayoutMode;
  theme: OEMThemeConfig;
  edgeCases: EdgeCaseState;
  showSafeZoneGuides: boolean;
  onTrackImpression: () => void;
  onTrackItemView: () => void;
  onTrackStoryView: () => void;
  onTrackTap: () => void;
}

export const LockScreenContainer: React.FC<LockScreenContainerProps> = ({
  layoutMode,
  theme,
  edgeCases,
  showSafeZoneGuides,
  onTrackImpression,
  onTrackStoryView,
  onTrackTap
}) => {
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [unlockModal, setUnlockModal] = useState<{ open: boolean; destination: string } | null>(null);
  const [currentTime, setCurrentTime] = useState('12:30');
  const [currentDate, setCurrentDate] = useState('Friday, Oct 20th');

  // Realistic time clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
      setCurrentDate(
        now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // Track impression on wake / mount (Slide 26: Once per wake when >= 50% on screen for 1 second)
  useEffect(() => {
    const timer = setTimeout(() => {
      onTrackImpression();
    }, 1000);
    return () => clearTimeout(timer);
  }, [layoutMode, onTrackImpression]);

  const handleSimulateUnlock = (destination: string) => {
    setUnlockModal({ open: true, destination });
  };

  const handleCancelUnlock = () => {
    // Slide 21: Unlock cancelled -> back to where they were, nothing is lost
    setUnlockModal(null);
  };

  const handleConfirmUnlock = () => {
    alert(`Device unlocked! Launching browser for: ${unlockModal?.destination}`);
    setUnlockModal(null);
  };

  return (
    <div className="relative mx-auto w-[360px] h-[740px] rounded-[48px] p-3.5 bg-slate-900 border-[6px] border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(30,58,138,0.2)] overflow-hidden">
      {/* Device Dynamic Island / Speaker Notch */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
        <div className="w-2 h-2 rounded-full bg-blue-950/60" />
      </div>

      {/* Screen Viewport with OEM Wallpaper */}
      <div className="relative w-full h-full rounded-[38px] overflow-hidden flex flex-col justify-between bg-cover bg-center select-none"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.7) 60%, rgba(15, 23, 42, 0.95) 100%), url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80')`
        }}
      >
        {/* Fullscreen Story View Overlay (Step 4) */}
        {isStoryOpen && (
          <FullScreenStoryView
            onClose={() => setIsStoryOpen(false)}
            onUnlockToBrowser={handleSimulateUnlock}
            onStoryViewCounted={onTrackStoryView}
          />
        )}

        {/* Unlock Prompt Modal (Slide 20 & 21: Unlock to go deeper / cancellation fallback) */}
        {unlockModal?.open && (
          <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-200">
            <div className="w-14 h-14 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center mb-3 text-blue-400">
              <Fingerprint className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Authentication Required
            </h3>
            <p className="text-xs text-white/70 mb-4 px-2">
              Unlock to proceed to external browser:
              <span className="block font-medium text-blue-400 mt-1">
                {unlockModal.destination}
              </span>
            </p>
            <div className="flex gap-2 w-full">
              <button
                onClick={handleCancelUnlock}
                className="flex-1 py-2 rounded-xl bg-white/10 active:bg-white/20 text-xs font-semibold text-white transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmUnlock}
                className="flex-1 py-2 rounded-xl bg-blue-600 active:bg-blue-500 text-xs font-semibold text-white shadow transition-all active:scale-95 flex items-center justify-center gap-1"
              >
                <Unlock className="w-3.5 h-3.5" /> Unlock
              </button>
            </div>
          </div>
        )}

        {/* Safe Zone Overlay Visualizers (Slide 3: Safe Canvas 30% / 55% / 15%) */}
        {showSafeZoneGuides && (
          <div className="absolute inset-0 pointer-events-none z-30 flex flex-col font-mono text-[9px]">
            {/* Top 30% System Zone */}
            <div className="h-[30%] border-b-2 border-dashed border-amber-400/60 bg-amber-500/10 p-2 flex justify-between items-start text-amber-300 font-bold">
              <span>TOP 30%: System Clock & Wallpaper</span>
              <span className="bg-amber-500/40 px-1 rounded">Protected</span>
            </div>

            {/* Middle 55% Widget Canvas */}
            <div className="h-[55%] border-b-2 border-dashed border-emerald-400/60 bg-emerald-500/10 p-2 flex justify-between items-start text-emerald-300 font-bold">
              <span>MIDDLE 55%: Widget Canvas</span>
              <span className="bg-emerald-500/40 px-1 rounded">Active Slot</span>
            </div>

            {/* Bottom 15% Danger Zone */}
            <div className="h-[15%] bg-rose-500/15 p-2 flex justify-between items-start text-rose-300 font-bold">
              <span>BOTTOM 15%: Biometrics & Gestures</span>
              <span className="bg-rose-500/40 px-1 rounded">Danger Zone</span>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TOP 30% CANVAS: System clock, status bar, and wallpaper hero       */}
        {/* ================================================================= */}
        <div className="h-[30%] pt-7 px-5 flex flex-col justify-between shrink-0">
          {/* Status bar */}
          <div className="flex items-center justify-between text-white/90 text-xs font-semibold px-1">
            <span className="font-mono text-[11px]">{currentTime}</span>
            <div className="flex items-center gap-1.5 text-white/80">
              <Wifi className="w-3.5 h-3.5" />
              <BatteryMedium className="w-4 h-4" />
            </div>
          </div>

          {/* Clock & Date Header */}
          <div className="text-center my-auto flex flex-col items-center">
            <div className="flex items-center gap-1 text-[11px] text-white/70 mb-0.5">
              <Lock className="w-3 h-3" />
              <span>{currentDate}</span>
            </div>
            <h1 className="text-5xl font-light text-white tracking-tight drop-shadow-md">
              {currentTime}
            </h1>
          </div>
        </div>

        {/* ================================================================= */}
        {/* MIDDLE 55% CANVAS: The Adaptive Widget Canvas (Anchored just above */}
        {/* the 15% bottom danger zone to ensure safe thumb reachability)      */}
        {/* ================================================================= */}
        <div className="h-[55%] px-3 flex flex-col justify-end pb-1.5 z-20 overflow-visible">
          {layoutMode === 'single-hero' && (
            <HeroCardLayout
              theme={theme}
              onCtaClick={() => setIsStoryOpen(true)}
              onInteraction={onTrackTap}
            />
          )}

          {layoutMode === 'unfolding-timeline' && (
            <UnfoldingTimelineLayout
              theme={theme}
              onCtaClick={() => setIsStoryOpen(true)}
              onInteraction={onTrackTap}
            />
          )}

          {layoutMode === 'compact-carousel' && (
            <CompactCarouselLayout
              theme={theme}
              onCtaClick={() => setIsStoryOpen(true)}
              onInteraction={onTrackTap}
            />
          )}

          {layoutMode === 'live-event-ticker' && (
            <LiveEventTickerLayout
              theme={theme}
              edgeCases={edgeCases}
              onOpenStory={() => setIsStoryOpen(true)}
              onSimulateUnlock={handleSimulateUnlock}
              onInteraction={onTrackTap}
            />
          )}
        </div>

        {/* ================================================================= */}
        {/* BOTTOM 15% CANVAS: Biometrics, Face unlock, and Home Gestures      */}
        {/* ================================================================= */}
        <div className="h-[15%] px-5 pb-3 flex flex-col justify-between items-center shrink-0 z-20">
          {/* Biometrics & Swipe indicator */}
          <div className="flex flex-col items-center gap-1">
            <Fingerprint className="w-5 h-5 text-white/50 animate-pulse" />
            <div className="flex items-center gap-1 text-[10px] text-white/60 tracking-wider font-medium">
              <ChevronUp className="w-3 h-3 animate-bounce" />
              <span>Swipe up to unlock</span>
            </div>
          </div>

          {/* Quick lock-screen shortcuts (Flashlight & Camera) */}
          <div className="w-full flex items-center justify-between px-2">
            <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 active:text-white active:scale-95 transition-all">
              <Flashlight className="w-4 h-4" />
            </button>
            <div className="w-24 h-1 bg-white/40 rounded-full" />
            <button className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70 active:text-white active:scale-95 transition-all">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
