import React from 'react';
import { 
  WidgetLayoutMode, 
  EdgeCaseState, 
  AnalyticsMetrics, 
  UserPersona 
} from '../../types/widget';
import { OEM_THEMES } from '../../theme/oemThemes';
import { 
  Palette, 
  Layers, 
  ShieldAlert, 
  BarChart3, 
  Eye, 
  RotateCcw,
  WifiOff,
  VideoOff,
  Clock,
  Compass
} from 'lucide-react';

interface SimulationControlsProps {
  layoutMode: WidgetLayoutMode;
  setLayoutMode: (mode: WidgetLayoutMode) => void;
  selectedThemeKey: string;
  setSelectedThemeKey: (key: string) => void;
  edgeCases: EdgeCaseState;
  setEdgeCases: React.Dispatch<React.SetStateAction<EdgeCaseState>>;
  analytics: AnalyticsMetrics;
  resetMetrics: () => void;
  showSafeZoneGuides: boolean;
  setShowSafeZoneGuides: (show: boolean) => void;
  persona: UserPersona;
  setPersona: (p: UserPersona) => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
  layoutMode,
  setLayoutMode,
  selectedThemeKey,
  setSelectedThemeKey,
  edgeCases,
  setEdgeCases,
  analytics,
  resetMetrics,
  showSafeZoneGuides,
  setShowSafeZoneGuides,
  persona,
  setPersona
}) => {
  const handlePersonaChange = (newPersona: UserPersona) => {
    setPersona(newPersona);
    // Slide 6: How it adapts per user
    if (newPersona === 'scanner') {
      setLayoutMode('compact-carousel');
    } else if (newPersona === 'deep-diver') {
      setLayoutMode('single-hero');
    } else if (newPersona === 'event-follower') {
      setLayoutMode('live-event-ticker');
    }
  };

  return (
    <div className="flex flex-col gap-5 w-full max-w-xl text-slate-200">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
            <h2 className="text-base font-bold text-white tracking-wide">
              PulseWidget Engine
            </h2>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
            PulseWidget Spec v1.0
          </span>
        </div>
        <p className="text-xs text-slate-400">
          "One adaptive widget, four layouts, one system that every OEM partner can wear."
        </p>
      </div>

      {/* 1. Layout Selector (Slide 9) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
          <Layers className="w-4 h-4 text-blue-400" />
          <span>Four Layouts, One System</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setLayoutMode('single-hero')}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              layoutMode === 'single-hero'
                ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-bold mb-0.5">1 · Single Hero</div>
            <div className="text-[10px] text-slate-400 leading-snug">16:9 visual, 15% peek edge, deep divers</div>
          </button>

          <button
            onClick={() => setLayoutMode('unfolding-timeline')}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              layoutMode === 'unfolding-timeline'
                ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-bold mb-0.5">2 · Unfolding Story</div>
            <div className="text-[10px] text-slate-400 leading-snug">70/30 split, live timestamped milestones</div>
          </button>

          <button
            onClick={() => setLayoutMode('compact-carousel')}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              layoutMode === 'compact-carousel'
                ? 'bg-blue-600/20 border-blue-500 text-white shadow-md'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-bold mb-0.5">3 · Compact Carousel</div>
            <div className="text-[10px] text-slate-400 leading-snug">Low-profile wide cards, fast scanners</div>
          </button>

          <button
            onClick={() => setLayoutMode('live-event-ticker')}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              layoutMode === 'live-event-ticker'
                ? 'bg-amber-500/20 border-amber-400 text-white shadow-md'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-bold text-amber-400 mb-0.5">4 · Live Event Ticker</div>
            <div className="text-[10px] text-slate-400 leading-snug">Flagship: score, clips, odds, 4 states</div>
          </button>
        </div>
      </div>

      {/* 2. Signals & Persona Adaptation (Slide 5 & 6) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>Layered Signals: How It Adapts</span>
          </div>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Auto-Routes Layout
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => handlePersonaChange('deep-diver')}
            className={`p-2 rounded-xl text-center border transition-all ${
              persona === 'deep-diver'
                ? 'bg-emerald-600/25 border-emerald-500 text-white'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white'
            }`}
          >
            <div className="text-xs font-bold">Deep Diver</div>
            <div className="text-[9px] text-slate-400">Single rich hero</div>
          </button>

          <button
            onClick={() => handlePersonaChange('scanner')}
            className={`p-2 rounded-xl text-center border transition-all ${
              persona === 'scanner'
                ? 'bg-emerald-600/25 border-emerald-500 text-white'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white'
            }`}
          >
            <div className="text-xs font-bold">Scanner</div>
            <div className="text-[9px] text-slate-400">Compact carousel</div>
          </button>

          <button
            onClick={() => handlePersonaChange('event-follower')}
            className={`p-2 rounded-xl text-center border transition-all ${
              persona === 'event-follower'
                ? 'bg-emerald-600/25 border-emerald-500 text-white'
                : 'bg-slate-800/50 border-slate-700/60 text-slate-400 hover:text-white'
            }`}
          >
            <div className="text-xs font-bold">Live Moment</div>
            <div className="text-[9px] text-slate-400">Sports & Ticker</div>
          </button>
        </div>
      </div>

      {/* 3. Partner Skin System (Slide 8) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
          <Palette className="w-4 h-4 text-purple-400" />
          <span>Constant Core, Flexible Partner Skin</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {Object.entries(OEM_THEMES).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setSelectedThemeKey(key)}
              className={`p-2 rounded-xl border text-left transition-all ${
                selectedThemeKey === key
                  ? 'border-purple-400 bg-purple-500/20 text-white shadow'
                  : 'border-slate-700/60 bg-slate-800/50 text-slate-400 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: config.accentColor }}
                />
                <span className="text-[11px] font-bold truncate">{config.name}</span>
              </div>
              <div className="text-[9px] text-slate-400 truncate">{config.partnerBrand}</div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Edge Cases & Degradation Matrix (Slide 21) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span>Edge Cases: Degrades, Never Breaks</span>
        </div>
        <p className="text-[11px] text-slate-400 mb-3">
          Simulate environmental constraints to verify graceful fallback behaviors:
        </p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <label className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-xl border border-slate-700/60 cursor-pointer hover:bg-slate-800">
            <input
              type="checkbox"
              checked={edgeCases.isOffline}
              onChange={(e) => setEdgeCases(prev => ({ ...prev, isOffline: e.target.checked }))}
              className="rounded accent-amber-500"
            />
            <span className="text-[11px] text-slate-300 flex items-center gap-1">
              <WifiOff className="w-3.5 h-3.5 text-amber-400" /> No Network (Cache)
            </span>
          </label>

          <label className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-xl border border-slate-700/60 cursor-pointer active:bg-slate-800">
            <input
              type="checkbox"
              checked={edgeCases.videoFails}
              onChange={(e) => setEdgeCases(prev => ({ ...prev, videoFails: e.target.checked }))}
              className="rounded accent-amber-500"
            />
            <span className="text-[11px] text-slate-300 flex items-center gap-1">
              <VideoOff className="w-3.5 h-3.5 text-amber-400" /> Video Fails (Still)
            </span>
          </label>

          <label className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-xl border border-slate-700/60 cursor-pointer active:bg-slate-800">
            <input
              type="checkbox"
              checked={edgeCases.matchEnded}
              onChange={(e) => setEdgeCases(prev => ({ ...prev, matchEnded: e.target.checked }))}
              className="rounded accent-amber-500"
            />
            <span className="text-[11px] text-slate-300 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-400" /> Match Ended (Recap)
            </span>
          </label>

          <label className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-xl border border-slate-700/60 cursor-pointer active:bg-slate-800">
            <input
              type="checkbox"
              checked={edgeCases.oddsRestricted}
              onChange={(e) => setEdgeCases(prev => ({ ...prev, oddsRestricted: e.target.checked }))}
              className="rounded accent-amber-500"
            />
            <span className="text-[11px] text-slate-300 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> Odds Restricted
            </span>
          </label>

          <label className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-xl border border-slate-700/60 cursor-pointer active:bg-slate-800 col-span-2">
            <input
              type="checkbox"
              checked={edgeCases.noSponsor}
              onChange={(e) => setEdgeCases(prev => ({ ...prev, noSponsor: e.target.checked }))}
              className="rounded accent-amber-500"
            />
            <span className="text-[11px] text-slate-300 flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-slate-400" /> No Sponsor (Neutral OEM Theme Fallback)
            </span>
          </label>
        </div>
      </div>

      {/* 5. Metrics & Monetization Engine (Slide 25 & 26) */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wider">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>Growth & Telemetry Engine</span>
          </div>
          <button
            onClick={resetMetrics}
            className="flex items-center gap-1 text-[10px] text-slate-400 active:text-white transition-colors"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5 mb-3">
          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/50">
            <div className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
              Viewable Impr.
            </div>
            <div className="text-base font-extrabold text-white mt-0.5">
              {analytics.viewableImpressions}
            </div>
            <div className="text-[8px] text-slate-400">≥50% for 1 sec</div>
          </div>

          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/50">
            <div className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
              Tap-Through
            </div>
            <div className="text-base font-extrabold text-emerald-400 mt-0.5">
              {analytics.ctr.toFixed(1)}%
            </div>
            <div className="text-[8px] text-slate-400">{analytics.taps} taps recorded</div>
          </div>

          <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/50">
            <div className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">
              Est. CPC Engine
            </div>
            <div className="text-base font-extrabold text-amber-400 mt-0.5">
              ${analytics.cpcRevenue.toFixed(2)}
            </div>
            <div className="text-[8px] text-slate-400">CTR × CPC × Impr</div>
          </div>
        </div>

        {/* Safe Zone Toggle Button */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => setShowSafeZoneGuides(!showSafeZoneGuides)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all active:scale-95 ${
              showSafeZoneGuides
                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                : 'bg-slate-800 border-slate-700 text-slate-300 active:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showSafeZoneGuides ? 'Hide Safe Zone Overlay' : 'Show 30/55/15 Safe Zones'}</span>
          </button>
          <span className="text-[10px] text-slate-500">
            Slide 3 Safe Canvas Test
          </span>
        </div>
      </div>
    </div>
  );
};
