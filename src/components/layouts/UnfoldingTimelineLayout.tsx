import React, { useState } from 'react';
import { MOCK_TIMELINE_STORY } from '../../data/mockData';
import { OEMThemeConfig } from '../../types/widget';
import { Radio, Clock, ChevronRight, Play } from 'lucide-react';

interface UnfoldingTimelineLayoutProps {
  theme: OEMThemeConfig;
  onCtaClick: () => void;
  onInteraction: () => void;
}

export const UnfoldingTimelineLayout: React.FC<UnfoldingTimelineLayoutProps> = ({
  theme,
  onCtaClick,
  onInteraction
}) => {
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);
  const story = MOCK_TIMELINE_STORY;

  return (
    <div className="w-full flex flex-col justify-end h-full select-none">
      {/* Label */}
      <div className="flex items-center justify-between px-2 mb-2 text-xs">
        <span className="text-[10px] tracking-wider uppercase font-semibold text-white/60">
          Layout 2: Unfolding Story Timeline
        </span>
        <span className="flex items-center gap-1 text-[10px] text-amber-400 font-medium bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
          <Radio className="w-2.5 h-2.5 animate-pulse text-amber-400" /> 70 / 30 Dual Panel
        </span>
      </div>

      {/* Main Dual-Panel Container (70/30 Split) */}
      <div
        style={{
          borderRadius: theme.borderRadius,
          boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.5), 0 0 16px ${theme.glowColor}`
        }}
        className="w-full bg-slate-900/95 border border-white/15 backdrop-blur-xl overflow-hidden flex flex-row h-[280px]"
      >
        {/* Left Main Panel: 70% Width - Latest Update & Media */}
        <div className="w-[70%] border-r border-white/10 flex flex-col justify-between p-3.5 bg-gradient-to-b from-slate-900 to-slate-950">
          <div>
            {/* Header with Breaking News Tag */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="bg-red-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded tracking-wider flex items-center gap-1 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                Breaking
              </span>
              <span className="text-[10px] text-white/50 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {story.timestamp}
              </span>
            </div>

            {/* Headline */}
            <h3 className="text-sm font-extrabold text-white leading-tight line-clamp-2 mb-2">
              {story.headline}
            </h3>

            {/* Silent Media Preview */}
            <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black/60 mb-2 border border-white/10">
              <img
                src={story.imageUrl}
                alt={story.headline}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40">
                  <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                </div>
              </div>
              <span className="absolute bottom-1 right-1 text-[9px] bg-black/70 px-1.5 py-0.5 rounded text-white/80">
                Silent clip
              </span>
            </div>

            {/* Short Intro */}
            <p className="text-[11px] text-white/75 line-clamp-2 leading-relaxed">
              {story.summary}
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-2 border-t border-white/10 mt-auto flex items-center justify-between">
            <span className="text-[10px] text-white/50">{story.readTime}</span>
            <button
              onClick={() => {
                onInteraction();
                onCtaClick();
              }}
              style={{
                backgroundColor: theme.ctaBg,
                color: theme.ctaTextColor
              }}
              className="flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold shadow hover:brightness-110 active:scale-95 transition-all"
            >
              <span>Follow Story</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Side Panel: 30% Width - Scrollable Milestones Timeline */}
        <div className="w-[30%] bg-black/40 flex flex-col p-2 overflow-y-auto">
          <div className="pb-1.5 mb-2 border-b border-white/10">
            <span className="text-[9px] uppercase tracking-wider font-bold text-white/50">
              Timeline
            </span>
          </div>

          <div className="relative flex-1 flex flex-col gap-2.5">
            {/* Vertical timeline rule */}
            <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-white/15 -z-0" />

            {story.milestones.map((milestone) => (
              <div
                key={milestone.id}
                onClick={() => {
                  onInteraction();
                  setSelectedMilestone(
                    selectedMilestone === milestone.id ? null : milestone.id
                  );
                }}
                className={`relative z-10 pl-4 text-left cursor-pointer transition-all ${
                  selectedMilestone === milestone.id ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute left-0 top-1 w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all ${
                    milestone.isImportant
                      ? 'border-red-500 bg-red-500/30'
                      : 'border-white/40 bg-slate-900'
                  }`}
                >
                  {milestone.isImportant && (
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  )}
                </div>

                <div className="flex flex-col">
                  <span className="text-[9px] font-mono font-medium text-blue-400">
                    {milestone.timeAgo}
                  </span>
                  <span className="text-[10px] font-semibold text-white/90 line-clamp-2 leading-tight">
                    {milestone.headline}
                  </span>
                  {selectedMilestone === milestone.id && (
                    <span className="text-[9px] text-white/60 mt-1 bg-white/5 p-1 rounded">
                      {milestone.summary}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
