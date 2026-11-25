import React, { useState, useEffect } from 'react';
import { LiveSportsWidget } from './components/LiveSportsWidget';
import { LiveSportsStoryView } from './components/LiveSportsStoryView';
import { SPORTS_EVENTS, SportsEventData } from './data/sportsEvents';
import { 
  Wifi, 
  BatteryMedium, 
  Fingerprint, 
  Camera, 
  Flashlight, 
  Lock, 
  Unlock, 
  Eye, 
  Smartphone, 
  ChevronUp,
  Trophy,
  CheckCircle2,
  Box,
  SlidersHorizontal,
  X,
  ExternalLink
} from 'lucide-react';

const HovavLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg 
    viewBox="0 0 1667 1667" 
    className={className} 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g>
      <circle cx="833.333" cy="833.333" r="789.583" fill="none" stroke="currentColor" strokeWidth="87.5px" />
      <path 
        d="M662.871,763.558l0,125.242l-346.508,0l0,-125.242l346.508,0Zm-292.236,-268.117l0,675.392l-162.817,0l0,-675.392l162.817,0Zm401.711,0l0,675.392l-162.354,0l0,-675.392l162.354,0Zm686.504,0l0,675.392l-162.354,0l-238.892,-420.263l0,420.263l-162.817,0l0,-675.392l162.817,0l238.892,420.267l0,-420.267l162.354,0Z" 
        fill="currentColor" 
        fillRule="nonzero" 
      />
    </g>
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
  </svg>
);

export const App: React.FC = () => {
  const [selectedEventId, setSelectedEventId] = useState<'fifa-world-cup' | 'super-bowl-lx' | 'operation-epic-fury'>('super-bowl-lx');
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'side-by-side' | 'interactive'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'interactive';
    }
    return 'side-by-side';
  });
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [showSafeZones, setShowSafeZones] = useState(false);
  const [unlockModal, setUnlockModal] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [targetStorySegment, setTargetStorySegment] = useState<number | undefined>(undefined);
  const [storyNavTimestamp, setStoryNavTimestamp] = useState<number>(0);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const activeEvent: SportsEventData = SPORTS_EVENTS[selectedEventId];

  // Lock body scroll when mobile settings drawer is open
  useEffect(() => {
    if (isMobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileDrawerOpen]);

  // Live time and date
  const [currentTime, setCurrentTime] = useState('19:45');
  const [currentDate, setCurrentDate] = useState('Thursday, Oct 15th');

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
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleConfirmUnlock = () => {
    const destination = unlockModal || activeEvent.bettingUrl || activeEvent.externalCoverageUrl;
    setUnlockModal(null);
    triggerToast(`Phone unlocked. Opening ${destination}`);
    window.open(destination, '_blank', 'noopener,noreferrer');
  };

  const handleOpenBetting = () => {
    if (activeEvent.bettingUrl) {
      setUnlockModal(activeEvent.bettingUrl);
    }
  };

  const handleWatchLatest = () => {
    // LIFO Event Stack Logic: Clicking the main CTA always navigates to the LATEST (most recent) story
    // In chronological timeline order (earliest at left, latest at right), the latest story is the rightmost item
    const latestIndex = activeEvent.stories.length - 1;
    setTargetStorySegment(latestIndex);
    setStoryNavTimestamp(Date.now());
    if (viewMode === 'interactive') {
      setIsStoryOpen(true);
    }
    triggerToast(`Watching live coverage (latest moment) · ${activeEvent.title}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-black">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-amber-400/60 shadow-2xl px-4 py-2.5 rounded-full flex items-center gap-2 text-xs font-semibold text-white animate-in fade-in slide-in-from-top-2 duration-200 backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Application Header (Desktop Only: Hidden on mobile viewports for 100% full-screen canvas) */}
      <header className="hidden md:block border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-40 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center font-black text-black shadow-lg shadow-amber-500/20 text-xs">
              <Trophy className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-extrabold tracking-tight text-white">
                  PulseWidget — Live Events 70/30
                </h1>
              </div>
              <p className="text-[11px] text-slate-400">
                The wallpaper screen as a home for widgets · {activeEvent.title}
              </p>
            </div>
          </div>

          {/* External View & Mode Controls (Preserved for Desktop Viewports) */}
          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Safe Zone Overlay Button */}
            <button
              onClick={() => setShowSafeZones(!showSafeZones)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all active:scale-95 ${
                showSafeZones
                  ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                  : 'bg-slate-800 border-slate-700 text-slate-300 active:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Safe Zones (30/55/15)</span>
            </button>

            {/* View Mode Toggle: Side-by-side vs Single Flow */}
            <div className="flex bg-slate-800 p-0.5 rounded-full border border-slate-700">
              <button
                onClick={() => setViewMode('side-by-side')}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  viewMode === 'side-by-side'
                    ? 'bg-amber-400 text-black shadow'
                    : 'text-slate-400 active:text-white'
                }`}
              >
                Two Screens View
              </button>
              <button
                onClick={() => {
                  setViewMode('interactive');
                  setIsStoryOpen(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                  viewMode === 'interactive'
                    ? 'bg-amber-400 text-black shadow'
                    : 'text-slate-400 active:text-white'
                }`}
              >
                Single Phone Flow
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Settings Trigger - Minimal, sleek Floating Action Button positioned smoothly in top corner */}
      <button
        onClick={() => setIsMobileDrawerOpen(true)}
        className="md:hidden fixed top-3.5 right-3.5 z-40 p-2.5 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-amber-400 shadow-2xl active:scale-90 active:bg-slate-800 transition-all flex items-center justify-center"
        aria-label="Open Settings and Controls"
        title="Settings & Control"
      >
        <SlidersHorizontal className="w-4 h-4" />
      </button>

      {/* EXTERNAL PRESENTATION TOOLBAR (Preserved for Desktop Viewports - Removed from mobile inline vertical flow) */}
      <div className="hidden md:block w-full bg-slate-900/60 border-b border-slate-800/80 px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
          {/* Event Switcher Toolbar */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Event Switcher:
            </span>
            <div className="flex bg-slate-800/90 p-0.5 rounded-xl border border-slate-700 flex-wrap gap-1">
              <button
                onClick={() => setSelectedEventId('super-bowl-lx')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                  selectedEventId === 'super-bowl-lx'
                    ? 'bg-sky-400 text-slate-950 shadow-md shadow-sky-400/20'
                    : 'text-slate-400 active:text-white'
                }`}
              >
                <span>🏈 Super Bowl LX</span>
              </button>
              <button
                onClick={() => setSelectedEventId('fifa-world-cup')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                  selectedEventId === 'fifa-world-cup'
                    ? 'bg-amber-400 text-black shadow-md shadow-amber-400/20'
                    : 'text-slate-400 active:text-white'
                }`}
              >
                <span>🏆 World Cup Final</span>
              </button>
              <button
                onClick={() => setSelectedEventId('operation-epic-fury')}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                  selectedEventId === 'operation-epic-fury'
                    ? 'bg-red-600 text-white shadow-md shadow-red-500/30'
                    : 'text-slate-400 active:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse inline-block" />
                <span>🚨 Breaking News: Operation Epic Fury</span>
              </button>
            </div>
          </div>

          {/* Wireframe Mode Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Layout Style:
            </span>
            <button
              onClick={() => setIsWireframe(!isWireframe)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border transition-all active:scale-95 ${
                isWireframe
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.3)]'
                  : 'bg-slate-800/90 border-slate-700 text-slate-400 active:text-white'
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span>{isWireframe ? 'Wireframe Mode Active' : 'Switch to Wireframe Mode'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE SETTINGS & CONFIGURATION DRAWER (SLIDE-OVER PANEL)                 */}
      {/* ========================================================================= */}
      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsMobileDrawerOpen(false)}
        className={`fixed inset-0 bg-black/75 backdrop-blur-sm z-50 transition-opacity duration-300 md:hidden ${
          isMobileDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-Over Panel */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[88%] max-w-sm bg-slate-950 border-l border-slate-800 z-50 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isMobileDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header with Primary Title & Subtitle */}
        <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/70 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-3 min-w-0 pr-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center font-black text-black shadow-lg shadow-amber-500/20 text-xs shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold text-white leading-tight tracking-tight truncate">
                PulseWidget — Live Events 70/30
              </h2>
              <p className="text-[11px] font-medium text-slate-400 tracking-wide mt-0.5">
                Settings & Control
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsMobileDrawerOpen(false)}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-400 active:text-white border border-slate-700/60 active:scale-90 transition-all shrink-0"
            aria-label="Close settings drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-5 text-xs">
          {/* Section 1: Event Switcher */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-400">
                Event Scenario
              </span>
              <span className="text-[9px] font-mono text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded">
                Live Prototype
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => {
                  setSelectedEventId('super-bowl-lx');
                  setIsMobileDrawerOpen(false);
                }}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-left font-bold transition-all active:scale-[0.98] ${
                  selectedEventId === 'super-bowl-lx'
                    ? 'bg-sky-500/15 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 active:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🏈</span>
                  <div className="flex flex-col">
                    <span className="text-xs">Super Bowl LX</span>
                    <span className="text-[10px] font-normal text-slate-400">NFL Championship Final</span>
                  </div>
                </div>
                {selectedEventId === 'super-bowl-lx' && (
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                )}
              </button>

              <button
                onClick={() => {
                  setSelectedEventId('fifa-world-cup');
                  setIsMobileDrawerOpen(false);
                }}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-left font-bold transition-all active:scale-[0.98] ${
                  selectedEventId === 'fifa-world-cup'
                    ? 'bg-amber-500/15 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.2)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 active:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🏆</span>
                  <div className="flex flex-col">
                    <span className="text-xs">World Cup Final</span>
                    <span className="text-[10px] font-normal text-slate-400">FIFA 2026 MetLife Stadium</span>
                  </div>
                </div>
                {selectedEventId === 'fifa-world-cup' && (
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                )}
              </button>

              <button
                onClick={() => {
                  setSelectedEventId('operation-epic-fury');
                  setIsMobileDrawerOpen(false);
                }}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-left font-bold transition-all active:scale-[0.98] ${
                  selectedEventId === 'operation-epic-fury'
                    ? 'bg-red-500/15 border-red-500 text-red-300 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 active:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0 ml-1 mr-0.5" />
                  <div className="flex flex-col">
                    <span className="text-xs">Operation Epic Fury</span>
                    <span className="text-[10px] font-normal text-slate-400">Breaking News & Live Dispatch</span>
                  </div>
                </div>
                {selectedEventId === 'operation-epic-fury' && (
                  <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0" />
                )}
              </button>
            </div>
          </div>

          {/* Section 2: Display Mode */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-400">
              Display Mode
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setViewMode('interactive');
                  setIsStoryOpen(false);
                }}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center font-bold transition-all active:scale-95 ${
                  viewMode === 'interactive'
                    ? 'bg-amber-400 text-black border-amber-400 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-300 active:bg-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span className="text-xs">Single Phone</span>
                <span className={`text-[9px] ${viewMode === 'interactive' ? 'text-black/80 font-medium' : 'text-emerald-400'}`}>
                  (Recommended)
                </span>
              </button>

              <button
                onClick={() => setViewMode('side-by-side')}
                className={`p-2.5 rounded-xl border flex flex-col items-center gap-1 text-center font-bold transition-all active:scale-95 ${
                  viewMode === 'side-by-side'
                    ? 'bg-amber-400 text-black border-amber-400 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-300 active:bg-slate-800'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span className="text-xs">Two Screens</span>
                <span className={`text-[9px] ${viewMode === 'side-by-side' ? 'text-black/80 font-medium' : 'text-slate-500'}`}>
                  (Side-by-side)
                </span>
              </button>
            </div>
          </div>

          {/* Section 3: Layout Style & Wireframe */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-400">
              Layout Style
            </span>
            <button
              onClick={() => setIsWireframe(!isWireframe)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border font-bold transition-all active:scale-95 ${
                isWireframe
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.25)]'
                  : 'bg-slate-900 border-slate-800 text-slate-300 active:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Box className="w-4 h-4 text-cyan-400" />
                <span className="text-xs">
                  {isWireframe ? 'Wireframe Mode Active' : 'Switch to Wireframe Mode'}
                </span>
              </div>
              <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${isWireframe ? 'bg-cyan-400 text-black font-black' : 'bg-slate-800 text-slate-400 font-bold'}`}>
                {isWireframe ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>

          {/* Section 4: Safe Zone Overlay */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-black uppercase tracking-wider text-slate-400">
              Guides & Overlays
            </span>
            <button
              onClick={() => setShowSafeZones(!showSafeZones)}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl border font-bold transition-all active:scale-95 ${
                showSafeZones
                  ? 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.25)]'
                  : 'bg-slate-900 border-slate-800 text-slate-300 active:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-amber-400" />
                <span className="text-xs">Safe Zones (30/55/15)</span>
              </div>
              <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${showSafeZones ? 'bg-amber-400 text-black font-black' : 'bg-slate-800 text-slate-400 font-bold'}`}>
                {showSafeZones ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>

        {/* Drawer Footer: Author Credit Section */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80 shrink-0 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider">
              Creator & Project
            </span>
            <span className="text-[9px] font-mono font-bold bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700">
              Ver 0.5
            </span>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-3 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <a
                href="https://www.HovavNuriel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white active:text-amber-400 transition-colors group"
                title="Hovav Nuriel Portfolio"
              >
                <HovavLogo className="w-5 h-5 text-white group-active:text-amber-400 transition-colors shrink-0" />
                <div className="flex flex-col">
                  <span className="font-bold text-xs tracking-tight text-white leading-tight group-hover:text-amber-400">
                    Hovav Nuriel
                  </span>
                  <span className="text-[10px] text-slate-400">Product Design & Systems</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/hovav"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-800/80 text-sky-400 hover:text-white border border-slate-700/60 active:scale-90 transition-all flex items-center justify-center"
                title="LinkedIn: Hovav Nuriel"
              >
                <LinkedinIcon className="w-4 h-4 text-sky-400" />
              </a>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
              <a
                href="https://www.hovavnuriel.com/thoughts/a-lock-screen-with-a-pulse"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400/90 hover:text-amber-300 active:underline flex items-center gap-1 font-semibold"
                title="Read Project Article: A Lock Screen with a Pulse"
              >
                <span>Read Project Article</span>
                <ExternalLink className="w-3 h-3 stroke-[2.5]" />
              </a>

              <a
                href="https://www.HovavNuriel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-white active:underline text-[10px]"
              >
                hovavnuriel.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace Preview Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-2 sm:p-6 lg:p-8 flex flex-col items-center justify-center relative">
        {/* Authentication Dialog Modal (External Step Out) */}
        {unlockModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl">
              <div className="w-14 h-14 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center mx-auto mb-3 text-blue-400">
                <Fingerprint className="w-8 h-8 animate-pulse" />
              </div>
              <h3 className="text-base font-bold text-white mb-1">
                Authentication Required
              </h3>
              <p className="text-xs text-slate-400 mb-2">
                The phone unlocks to open external partner:
              </p>
              <div className="bg-black/60 border border-white/10 rounded-xl p-2.5 mb-4 text-[11px] font-mono text-blue-400 break-all">
                {unlockModal}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setUnlockModal(null)}
                  className="flex-1 py-2 rounded-xl bg-slate-800 active:bg-slate-700 text-xs font-semibold text-white transition-all active:scale-95"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmUnlock}
                  className="flex-1 py-2 rounded-xl bg-blue-600 active:bg-blue-500 text-xs font-semibold text-white flex items-center justify-center gap-1 transition-all active:scale-95 shadow-lg"
                >
                  <Unlock className="w-3.5 h-3.5" /> Unlock & Open
                </button>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'side-by-side' ? (
          /* ========================================================================= */
          /* SIDE BY SIDE MODE: Two Screens High-Fidelity                              */
          /* ========================================================================= */
          <div className="flex flex-col xl:flex-row items-start justify-center gap-10 w-full animate-in fade-in duration-300">
            {/* Screen 1: The Widget on Lockscreen */}
            <div className="flex flex-col items-center">
              <div className="mb-3 flex items-center justify-between w-full max-w-[360px] px-2 text-xs">
                <span className="font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5" /> Screen 1: Lock-Screen Widget
                </span>
              </div>

              {/* Phone Frame 1 */}
              <div className="relative w-[360px] max-w-[calc(100vw-24px)] h-[720px] rounded-[48px] p-3.5 bg-slate-900 border-[6px] border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.15)] overflow-hidden">
                {/* Dynamic Camera Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-center pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                  <div className="w-2 h-2 rounded-full bg-amber-950/40" />
                </div>

                {/* Wallpaper Canvas */}
                <div 
                  className="relative w-full h-full rounded-[38px] overflow-hidden flex flex-col justify-between bg-cover bg-center select-none"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.75) 65%, rgba(15, 23, 42, 0.98) 100%), url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80')`
                  }}
                >
                  {/* Safe Zone Visualizer */}
                  {showSafeZones && (
                    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col font-mono text-[9px]">
                      <div className="h-[30%] border-b-2 border-dashed border-amber-400/60 bg-amber-500/10 p-2 flex justify-between text-amber-300 font-bold">
                        <span>TOP 30%: System Clock & Wallpaper</span>
                        <span className="bg-amber-500/30 px-1 rounded">Protected</span>
                      </div>
                      <div className="h-[55%] border-b-2 border-dashed border-emerald-400/60 bg-emerald-500/10 p-2 flex justify-between text-emerald-300 font-bold">
                        <span>MIDDLE 55%: 70/30 Widget Canvas</span>
                        <span className="bg-emerald-500/30 px-1 rounded">Active</span>
                      </div>
                      <div className="h-[15%] bg-rose-500/15 p-2 flex justify-between text-rose-300 font-bold">
                        <span>BOTTOM 15%: Biometrics Danger Zone</span>
                        <span className="bg-rose-500/30 px-1 rounded">Protected</span>
                      </div>
                    </div>
                  )}

                  {/* Top 30% Canvas */}
                  <div className="h-[30%] pt-7 px-5 flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between text-white/90 text-xs font-semibold px-1">
                      <span className="font-mono text-[11px]">{currentTime}</span>
                      <div className="flex items-center gap-1.5 text-white/80">
                        <Wifi className="w-3.5 h-3.5" />
                        <BatteryMedium className="w-4 h-4" />
                      </div>
                    </div>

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

                  {/* Middle 55% Canvas: 70/30 Live Sports Widget */}
                  <div className="h-[55%] px-2.5 flex flex-col justify-end pb-1.5 z-20">
                    <LiveSportsWidget
                      eventData={activeEvent}
                      onWatchNow={handleWatchLatest}
                      onOpenBetting={handleOpenBetting}
                      isWireframe={isWireframe}
                    />
                  </div>

                  {/* Bottom 15% Canvas */}
                  <div className="h-[15%] px-5 pb-3 flex flex-col justify-between items-center shrink-0 z-20">
                    <div className="flex flex-col items-center gap-1">
                      <Fingerprint className="w-5 h-5 text-white/50 animate-pulse" />
                      <div className="flex items-center gap-1 text-[10px] text-white/60 tracking-wider font-medium">
                        <ChevronUp className="w-3 h-3 animate-bounce" />
                        <span>Swipe up to unlock</span>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-between px-2">
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70">
                        <Flashlight className="w-4 h-4" />
                      </div>
                      <div className="w-24 h-1 bg-white/40 rounded-full" />
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70">
                        <Camera className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Explanatory Annotations */}
              <div className="mt-4 w-full max-w-[360px] min-h-[125px] bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300">
                <div className="font-bold text-amber-400 mb-1">
                  {activeEvent.eventType === 'news' ? 'BREAKING NEWS 70/30 FEED' : 'PARTNER FRAME & 70/30 FEED'}
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                  {activeEvent.eventType === 'news'
                    ? `Ver02 breaking news layout with red tactical warning frame. Left 70% features real-time footage & "${activeEvent.ctaTimeLabel}". Right 30% features chronological updates.`
                    : `Ver02 taller featured content with dark bottom gradient. Left 70% features headline overlay and clean "${activeEvent.ctaTimeLabel}" CTA. Right 30% features 5 events with player last names.`}
                </p>
                {activeEvent.eventType === 'sports' ? (
                  <div className="text-[10px] text-emerald-400 font-semibold">
                    ✓ Tap "Betting & Odds" to trigger betting authentication flow
                  </div>
                ) : (
                  <div className="text-[10px] text-rose-400 font-semibold">
                    ✓ Betting is disabled and removed for news events
                  </div>
                )}
              </div>
            </div>

            {/* Screen 2: The Immersive Story View */}
            <div className="flex flex-col items-center">
              <div className="mb-3 flex items-center justify-between w-full max-w-[360px] px-2 text-xs">
                <span className="font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  <Smartphone className="w-3.5 h-3.5" /> Screen 2: Immersive Story View
                </span>
              </div>

              {/* Phone Frame 2 */}
              <div className="relative w-[360px] max-w-[calc(100vw-24px)] h-[720px] rounded-[48px] p-3.5 bg-slate-900 border-[6px] border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(59,130,246,0.15)] overflow-hidden">
                {/* Dynamic Camera Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-center pointer-events-none">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                  <div className="w-2 h-2 rounded-full bg-blue-950/40" />
                </div>

                {/* Story View Container */}
                <div className="relative w-full h-full rounded-[38px] overflow-hidden flex flex-col justify-between bg-black select-none">
                  <LiveSportsStoryView
                    eventData={activeEvent}
                    initialSegment={targetStorySegment}
                    navTimestamp={storyNavTimestamp}
                    autoLoop={true}
                    isWireframe={isWireframe}
                    onClose={() => triggerToast('Device remained locked · Returned to widget')}
                    onUnlockToBrowser={(url) => setUnlockModal(url || activeEvent.externalCoverageUrl || null)}
                  />
                </div>
              </div>

              {/* Explanatory Annotations */}
              <div className="mt-4 w-full max-w-[360px] min-h-[125px] bg-slate-900/90 border border-slate-800 rounded-2xl p-4 text-xs text-slate-300">
                <div className="font-bold text-amber-400 mb-1">IMMERSIVE SOCIAL STORY VIEW</div>
                <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
                  5 full stories with top segmented progress bar placed below camera cutout. Consistent badge widths ensure zero layout shift.
                </p>
                <div className="text-[10px] text-blue-400 font-semibold">
                  ✓ Device remains locked during full story view
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================================= */
          /* INTERACTIVE PHONE FLOW: Single Phone End-to-End Walkthrough                */
          /* ========================================================================= */
          <div className="flex flex-col items-center animate-in fade-in duration-300">
            <div className="mb-3 text-xs text-slate-400 text-center">
              Click <strong className="text-amber-400">"{activeEvent.ctaTimeLabel}"</strong> or any feed event to open the full-screen story view.
            </div>

            {/* Interactive Phone */}
            <div className="relative w-[360px] max-w-[calc(100vw-24px)] h-[720px] rounded-[48px] p-3.5 bg-slate-900 border-[6px] border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_40px_rgba(251,191,36,0.2)] overflow-hidden">
              {/* Dynamic Camera Notch */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-center pointer-events-none">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800 mr-2" />
                <div className="w-2 h-2 rounded-full bg-amber-950/40" />
              </div>

              {/* Viewport with smooth horizontal slide-in / slide-out transitions (Requirement 4) */}
              <div className="relative w-full h-full rounded-[38px] overflow-hidden bg-black select-none">
                {/* LAYER 1: Home Screen Widget Canvas (Smoothly slides out to left when story opens, slides back when closed) */}
                <div 
                  className={`absolute inset-0 w-full h-full rounded-[38px] overflow-hidden flex flex-col justify-between bg-cover bg-center transition-all duration-300 ease-out ${
                    isStoryOpen 
                      ? '-translate-x-[28%] opacity-30 scale-[0.97] pointer-events-none' 
                      : 'translate-x-0 opacity-100 scale-100 pointer-events-auto'
                  }`}
                  style={{
                    backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.75) 65%, rgba(15, 23, 42, 0.98) 100%), url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80')`
                  }}
                >
                  {/* Safe zones */}
                  {showSafeZones && (
                    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col font-mono text-[9px]">
                      <div className="h-[30%] border-b-2 border-dashed border-amber-400/60 bg-amber-500/10 p-2 flex justify-between text-amber-300 font-bold">
                        <span>TOP 30%: System Clock & Wallpaper</span>
                        <span className="bg-amber-500/30 px-1 rounded">Protected</span>
                      </div>
                      <div className="h-[55%] border-b-2 border-dashed border-emerald-400/60 bg-emerald-500/10 p-2 flex justify-between text-emerald-300 font-bold">
                        <span>MIDDLE 55%: 70/30 Widget Canvas</span>
                        <span className="bg-emerald-500/30 px-1 rounded">Active</span>
                      </div>
                      <div className="h-[15%] bg-rose-500/15 p-2 flex justify-between text-rose-300 font-bold">
                        <span>BOTTOM 15%: Biometrics Danger Zone</span>
                        <span className="bg-rose-500/30 px-1 rounded">Protected</span>
                      </div>
                    </div>
                  )}

                  {/* Top 30% */}
                  <div className="h-[30%] pt-7 px-5 flex flex-col justify-between shrink-0">
                    <div className="flex items-center justify-between text-white/90 text-xs font-semibold px-1">
                      <span className="font-mono text-[11px]">{currentTime}</span>
                      <div className="flex items-center gap-1.5 text-white/80">
                        <Wifi className="w-3.5 h-3.5" />
                        <BatteryMedium className="w-4 h-4" />
                      </div>
                    </div>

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

                  {/* Middle 55%: Widget Canvas */}
                  <div className="h-[55%] px-2.5 flex flex-col justify-end pb-1.5 z-20">
                    <LiveSportsWidget
                      eventData={activeEvent}
                      onWatchNow={handleWatchLatest}
                      onOpenBetting={handleOpenBetting}
                      isWireframe={isWireframe}
                    />
                  </div>

                  {/* Bottom 15%: Biometrics */}
                  <div className="h-[15%] px-5 pb-3 flex flex-col justify-between items-center shrink-0 z-20">
                    <div className="flex flex-col items-center gap-1">
                      <Fingerprint className="w-5 h-5 text-white/50 animate-pulse" />
                      <div className="flex items-center gap-1 text-[10px] text-white/60 tracking-wider font-medium">
                        <ChevronUp className="w-3 h-3 animate-bounce" />
                        <span>Swipe up to unlock</span>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-between px-2">
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70">
                        <Flashlight className="w-4 h-4" />
                      </div>
                      <div className="w-24 h-1 bg-white/40 rounded-full" />
                      <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/70">
                        <Camera className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* LAYER 2: Immersive Story View (Slides in from Right to Left; Slides out to Right on exit) */}
                <div 
                  className={`absolute inset-0 w-full h-full rounded-[38px] overflow-hidden z-30 transition-transform duration-300 ease-out shadow-[-15px_0_35px_rgba(0,0,0,0.85)] ${
                    isStoryOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
                  }`}
                >
                  <LiveSportsStoryView
                    eventData={activeEvent}
                    initialSegment={targetStorySegment}
                    navTimestamp={storyNavTimestamp}
                    autoLoop={false}
                    isWireframe={isWireframe}
                    onClose={() => {
                      setIsStoryOpen(false);
                      triggerToast('Device remained locked · Returned to widget');
                    }}
                    onUnlockToBrowser={(url) => setUnlockModal(url || activeEvent.externalCoverageUrl || null)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Version Counter: 0.5 in Bottom-Left Corner (Preserved for Desktop Viewports) */}
        <div className="hidden md:block fixed bottom-4 left-5 z-30 pointer-events-none">
          <div className="bg-slate-900/80 border border-slate-700/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-slate-400 shadow-lg">
            0.5
          </div>
        </div>

        {/* Author Credit / "About Me" Section in Bottom-Right Corner (Preserved for Desktop Viewports; Mobile in Drawer) */}
        <div className="hidden md:block fixed bottom-4 right-5 z-30">
          <div className="bg-slate-900/90 border border-slate-700/80 backdrop-blur-xl px-4 py-2 rounded-full flex items-center gap-3 text-xs text-slate-300 shadow-2xl">
            {/* Creator Logo & Name */}
            <a
              href="https://www.HovavNuriel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white active:text-amber-400 transition-colors group"
              title="Hovav Nuriel Portfolio"
            >
              <HovavLogo className="w-5 h-5 text-white group-active:text-amber-400 transition-colors" />
              <span className="font-bold text-xs tracking-tight">Hovav Nuriel</span>
            </a>

            <span className="text-slate-500 font-mono">·</span>

            {/* Project Article Link */}
            <a
              href="https://www.hovavnuriel.com/thoughts/a-lock-screen-with-a-pulse"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-300 active:text-white transition-colors font-medium hover:text-white"
              title="Read Project Article: A Lock Screen with a Pulse"
            >
              Article
            </a>

            <span className="text-slate-500 font-mono">·</span>

            {/* LinkedIn Profile with Icon */}
            <a
              href="https://www.linkedin.com/in/hovav"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-300 active:text-sky-400 transition-colors font-medium hover:text-sky-400"
              title="LinkedIn: Hovav Nuriel"
            >
              <LinkedinIcon className="w-4 h-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};
