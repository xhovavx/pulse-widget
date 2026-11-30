import React, { useEffect, useState } from 'react';
import { Menu, X, Wifi, BatteryMedium, Fingerprint, Camera, Flashlight, Lock, ChevronUp } from 'lucide-react';
import { LiveSportsWidget } from '../LiveSportsWidget';
import { LiveSportsStoryView } from '../LiveSportsStoryView';
import { SPORTS_EVENTS, SportsEventData } from '../../data/sportsEvents';

type EventId = 'fifa-world-cup' | 'super-bowl-lx' | 'operation-epic-fury';

const EVENT_OPTIONS: { id: EventId; label: string }[] = [
  { id: 'fifa-world-cup', label: 'FIFA World Cup' },
  { id: 'super-bowl-lx', label: 'Super Bowl LX' },
  { id: 'operation-epic-fury', label: 'Operation Epic Fury' }
];

const openExternal = (url?: string | null) => {
  if (url) window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Chrome-free build of the lock-screen + story experience for `?embed=true`.
 * Fills the iframe (100vw x 100vh), no bezel, no showcase controls.
 */
export const EmbedApp: React.FC = () => {
  const [selectedEventId, setSelectedEventId] = useState<EventId>('super-bowl-lx');
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [targetStorySegment, setTargetStorySegment] = useState<number | undefined>(undefined);
  const [storyNavTimestamp, setStoryNavTimestamp] = useState(0);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  const activeEvent: SportsEventData = SPORTS_EVENTS[selectedEventId];

  // Lock page scroll / background for the iframe document
  useEffect(() => {
    const html = document.documentElement;
    const prev = [html.style.overflow, document.body.style.overflow, document.body.style.margin, document.body.style.background];
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.margin = '0';
    document.body.style.background = '#000';
    return () => {
      [html.style.overflow, document.body.style.overflow, document.body.style.margin, document.body.style.background] = prev;
    };
  }, []);

  useEffect(() => {
    const now = new Date();
    setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    setCurrentDate(now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' }));
  }, []);

  // LIFO: always open the latest (rightmost) story first
  const openLatestStory = () => {
    setTargetStorySegment(activeEvent.stories.length - 1);
    setStoryNavTimestamp(Date.now());
    setIsStoryOpen(true);
  };

  const selectEvent = (id: EventId) => {
    setSelectedEventId(id);
    setTargetStorySegment(undefined);
    setIsStoryOpen(false);
    setIsDrawerOpen(false);
  };

  const selectScreen = (mode: 'lock' | 'story') => {
    if (mode === 'story') openLatestStory();
    else setIsStoryOpen(false);
    setIsDrawerOpen(false);
  };

  return (
    <div className="fixed inset-0 w-screen h-[100dvh] overflow-hidden bg-black text-white select-none font-sans">
      {/* LAYER 1: Lock screen with widget */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-cover bg-center transition-all duration-300 ease-out ${
          isStoryOpen
            ? '-translate-x-[28%] opacity-30 scale-[0.97] pointer-events-none'
            : 'translate-x-0 opacity-100 scale-100 pointer-events-auto'
        }`}
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.45) 0%, rgba(15, 23, 42, 0.75) 65%, rgba(15, 23, 42, 0.98) 100%), url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&auto=format&fit=crop&q=80')`
        }}
      >
        <div className="h-[30%] pt-[max(3rem,calc(env(safe-area-inset-top)+2.5rem))] px-5 flex flex-col justify-between shrink-0">
          <div className="flex items-center justify-between text-white/90 text-xs font-semibold px-1">
            <span className="font-mono text-[11px]">{currentTime}</span>
            <div className="flex items-center gap-1.5 text-white/80 mr-11">
              <Wifi className="w-3.5 h-3.5" />
              <BatteryMedium className="w-4 h-4" />
            </div>
          </div>
          <div className="text-center my-auto flex flex-col items-center">
            <div className="flex items-center gap-1 text-[11px] text-white/70 mb-0.5">
              <Lock className="w-3 h-3" />
              <span>{currentDate}</span>
            </div>
            <h1 className="text-5xl font-light text-white tracking-tight drop-shadow-md">{currentTime}</h1>
          </div>
        </div>

        <div className="h-[55%] px-2.5 flex flex-col justify-end pb-1.5 z-20">
          <LiveSportsWidget
            eventData={activeEvent}
            onWatchNow={openLatestStory}
            onOpenBetting={() => openExternal(activeEvent.bettingUrl)}
            isWireframe={false}
          />
        </div>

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

      {/* LAYER 2: Story mode (slides in right-to-left, out left-to-right) */}
      <div
        className={`absolute inset-0 overflow-hidden z-30 transition-transform duration-300 ease-out shadow-[-15px_0_35px_rgba(0,0,0,0.85)] ${
          isStoryOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'
        }`}
      >
        <LiveSportsStoryView
          eventData={activeEvent}
          initialSegment={targetStorySegment}
          navTimestamp={storyNavTimestamp}
          autoLoop={false}
          isWireframe={false}
          onClose={() => setIsStoryOpen(false)}
          onUnlockToBrowser={(url) => openExternal(url || activeEvent.externalCoverageUrl)}
        />
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setIsDrawerOpen(true)}
        aria-label="Open menu"
        className="absolute z-[60] right-3 w-8 h-8 rounded-full bg-black/60 border border-white/30 text-white backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform"
        style={{ top: 'max(0.5rem, env(safe-area-inset-top))' }}
      >
        <Menu className="w-4 h-4" />
      </button>

      {/* Drawer */}
      <div
        className={`absolute inset-0 z-[70] bg-black/60 transition-opacity duration-200 ${
          isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsDrawerOpen(false)}
      />
      <aside
        className={`absolute top-0 right-0 bottom-0 z-[80] w-[78%] max-w-[300px] bg-black border-l border-white/20 flex flex-col transition-transform duration-300 ease-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isDrawerOpen}
      >
        <div
          className="flex items-center justify-between px-4 pb-3 border-b border-white/20"
          style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
        >
          <span className="text-xs font-bold tracking-wider uppercase">Menu</span>
          <button
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center active:scale-90 transition-transform"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-6">
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">Events</h2>
            <div className="flex flex-col gap-2">
              {EVENT_OPTIONS.map((opt) => {
                const active = opt.id === selectedEventId;
                return (
                  <button
                    key={opt.id}
                    onClick={() => selectEvent(opt.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                      active ? 'bg-white text-black border-white' : 'bg-black text-white border-white/30'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-wider text-white/60 mb-2">Screen Mode</h2>
            <div className="flex flex-col gap-2">
              {([
                { id: 'lock', label: 'Lock Screen Widget', active: !isStoryOpen },
                { id: 'story', label: 'Full-Screen Story', active: isStoryOpen }
              ] as const).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => selectScreen(opt.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors ${
                    opt.active ? 'bg-white text-black border-white' : 'bg-black text-white border-white/30'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
};
