import React, { useState } from 'react';
import { MOCK_HERO_STORIES } from '../../data/mockData';
import { OEMThemeConfig, HeroInteractionStyle } from '../../types/widget';
import { Heart, MessageSquare, ChevronRight, Layers, ArrowRight } from 'lucide-react';

interface HeroCardLayoutProps {
  theme: OEMThemeConfig;
  onCtaClick: (storyId: string) => void;
  onInteraction: () => void;
}

export const HeroCardLayout: React.FC<HeroCardLayoutProps> = ({
  theme,
  onCtaClick,
  onInteraction
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [styleMode, setStyleMode] = useState<HeroInteractionStyle>('horizontal-peek');

  const story = MOCK_HERO_STORIES[currentIndex];
  const nextStory = MOCK_HERO_STORIES[(currentIndex + 1) % MOCK_HERO_STORIES.length];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onInteraction();
    setCurrentIndex((prev) => (prev + 1) % MOCK_HERO_STORIES.length);
  };

  return (
    <div className="w-full flex flex-col justify-end h-full select-none">
      {/* Mode Toggle Controls (Slide 10: Horizontal peek vs Vertical stack mode) */}
      <div className="flex items-center justify-between px-2 mb-2 text-xs">
        <span className="text-[10px] tracking-wider uppercase font-semibold text-white/60">
          Layout 1: Single Dynamic Hero
        </span>
        <div className="flex gap-1 bg-black/40 backdrop-blur-md p-0.5 rounded-full border border-white/10">
          <button
            onClick={() => setStyleMode('horizontal-peek')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-all ${
              styleMode === 'horizontal-peek'
                ? 'bg-white/20 text-white shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            15% Peek
          </button>
          <button
            onClick={() => setStyleMode('vertical-stack')}
            className={`px-2 py-0.5 rounded-full text-[10px] font-medium flex items-center gap-1 transition-all ${
              styleMode === 'vertical-stack'
                ? 'bg-white/20 text-white shadow-sm'
                : 'text-white/60 hover:text-white'
            }`}
          >
            <Layers className="w-2.5 h-2.5" /> Stack
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative overflow-visible">
        {styleMode === 'horizontal-peek' ? (
          /* Horizontal 15% Peek Mode */
          <div className="relative flex items-stretch">
            {/* Active Primary Card (85% width) */}
            <div
              style={{
                borderRadius: theme.borderRadius,
                boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.45), 0 0 16px ${theme.glowColor}`
              }}
              className="relative w-[85%] bg-slate-900/90 border border-white/15 backdrop-blur-xl overflow-hidden flex flex-col transition-all duration-300 z-10"
            >
              {/* 16:9 Visual Header */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={story.imageUrl}
                  alt={story.headline}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <span
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeTextColor
                  }}
                  className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-md backdrop-blur-sm"
                >
                  {story.category}
                </span>
              </div>

              {/* Content Area */}
              <div className="p-3.5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-sm font-bold text-white leading-snug line-clamp-2 mb-1.5">
                    {story.headline}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-2 leading-relaxed mb-3">
                    {story.snippet}
                  </p>
                </div>

                {/* Footer with Social Proof and CTA */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10 mt-auto">
                  <div className="flex items-center gap-3 text-white/60 text-[11px]">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/30" />
                      {story.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-400 fill-blue-400/30" />
                      {story.comments}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onInteraction();
                      onCtaClick(story.id);
                    }}
                    style={{
                      backgroundColor: theme.ctaBg,
                      color: theme.ctaTextColor
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all"
                  >
                    <span>{story.readTime}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 15% Peek Edge for Next Card (Signals swipeability) */}
            <div
              onClick={handleNext}
              style={{
                borderRadius: theme.borderRadius
              }}
              className="absolute right-0 top-0 bottom-0 w-[17%] bg-slate-800/60 border border-white/10 backdrop-blur-md overflow-hidden cursor-pointer group flex flex-col justify-center items-center hover:bg-slate-700/60 transition-all z-0 pl-1.5"
              title="Next story (15% peek)"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/40 pointer-events-none" />
              <img
                src={nextStory.imageUrl}
                alt="Next peek"
                className="absolute inset-0 w-full h-full object-cover opacity-35 filter blur-[1px] group-hover:scale-110 transition-transform"
              />
              <ChevronRight className="w-5 h-5 text-white/90 z-10 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        ) : (
          /* Vertical Stack Mode (Slide 10: Cards peel away for one-handed use) */
          <div className="relative w-full">
            {/* Background layered card */}
            <div
              style={{ borderRadius: theme.borderRadius }}
              className="absolute -top-2 left-3 right-3 h-24 bg-slate-800/70 border border-white/10 scale-95 opacity-60 z-0"
            />
            {/* Front Card */}
            <div
              style={{
                borderRadius: theme.borderRadius,
                boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.45), 0 0 16px ${theme.glowColor}`
              }}
              className="relative w-full bg-slate-900/90 border border-white/15 backdrop-blur-xl overflow-hidden flex flex-col transition-all duration-300 z-10"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                <img
                  src={story.imageUrl}
                  alt={story.headline}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <span
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeTextColor
                  }}
                  className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                >
                  {story.category}
                </span>
                <button
                  onClick={handleNext}
                  className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-medium text-white flex items-center gap-1 border border-white/10"
                >
                  Peel Next <ArrowRight className="w-2.5 h-2.5" />
                </button>
              </div>

              <div className="p-3.5">
                <h3 className="text-sm font-bold text-white leading-snug line-clamp-2 mb-1">
                  {story.headline}
                </h3>
                <p className="text-xs text-white/70 line-clamp-2 mb-3">
                  {story.snippet}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <div className="flex items-center gap-3 text-white/60 text-[11px]">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-400" />
                      {story.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                      {story.comments}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onInteraction();
                      onCtaClick(story.id);
                    }}
                    style={{
                      backgroundColor: theme.ctaBg,
                      color: theme.ctaTextColor
                    }}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                  >
                    {story.readTime}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
