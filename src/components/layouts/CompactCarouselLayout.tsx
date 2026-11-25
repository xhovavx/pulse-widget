import React, { useState } from 'react';
import { MOCK_CAROUSEL_ITEMS } from '../../data/mockData';
import { OEMThemeConfig } from '../../types/widget';
import { Heart, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';

interface CompactCarouselLayoutProps {
  theme: OEMThemeConfig;
  onCtaClick: (id: string) => void;
  onInteraction: () => void;
}

export const CompactCarouselLayout: React.FC<CompactCarouselLayoutProps> = ({
  theme,
  onCtaClick,
  onInteraction
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevItem = () => {
    onInteraction();
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : MOCK_CAROUSEL_ITEMS.length - 1));
  };

  const nextItem = () => {
    onInteraction();
    setCurrentIndex((prev) => (prev < MOCK_CAROUSEL_ITEMS.length - 1 ? prev + 1 : 0));
  };

  const currentStory = MOCK_CAROUSEL_ITEMS[currentIndex];
  const nextStory = MOCK_CAROUSEL_ITEMS[(currentIndex + 1) % MOCK_CAROUSEL_ITEMS.length];

  return (
    <div className="w-full flex flex-col justify-end h-full select-none">
      {/* Header Info */}
      <div className="flex items-center justify-between px-2 mb-2 text-xs">
        <span className="text-[10px] tracking-wider uppercase font-semibold text-white/60">
          Layout 3: Compact Horizontal Carousel
        </span>
        <span className="text-[10px] text-white/50">
          {currentIndex + 1} of {MOCK_CAROUSEL_ITEMS.length}
        </span>
      </div>

      {/* Low-profile wide card with 15% peeking edge */}
      <div className="relative flex items-center overflow-visible">
        {/* Main Active Card (85% width) */}
        <div
          style={{
            borderRadius: theme.borderRadius,
            boxShadow: `0 8px 30px rgba(0, 0, 0, 0.4), 0 0 16px ${theme.glowColor}`
          }}
          className="relative w-[85%] bg-slate-900/95 border border-white/15 backdrop-blur-xl p-3 flex gap-3 items-center z-10 transition-all duration-300"
        >
          {/* Thumbnail Image */}
          <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-950 border border-white/10">
            <img
              src={currentStory.thumbnail}
              alt={currentStory.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-1 left-1 bg-black/75 px-1 py-0.5 rounded text-[8px] font-bold text-white/90">
              {currentStory.category}
            </span>
          </div>

          {/* Headline & Details */}
          <div className="flex flex-col justify-between flex-1 min-w-0 h-20">
            <div>
              <span className="text-[9px] text-white/50">{currentStory.timeAgo}</span>
              <h4 className="text-xs font-bold text-white leading-snug line-clamp-2 mt-0.5">
                {currentStory.title}
              </h4>
            </div>

            {/* Social counts & CTA */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2 text-white/60 text-[10px]">
                <span className="flex items-center gap-0.5">
                  <Heart className="w-3 h-3 text-rose-400" />
                  {currentStory.likes}
                </span>
                <span className="flex items-center gap-0.5">
                  <MessageSquare className="w-3 h-3 text-blue-400" />
                  {currentStory.comments}
                </span>
              </div>

              <button
                onClick={() => {
                  onInteraction();
                  onCtaClick(currentStory.id);
                }}
                style={{
                  backgroundColor: theme.ctaBg,
                  color: theme.ctaTextColor
                }}
                className="px-2.5 py-1 rounded-full text-[10px] font-bold hover:brightness-110 active:scale-95 transition-all"
              >
                {currentStory.cta}
              </button>
            </div>
          </div>
        </div>

        {/* 15% Peeking Edge for Next Story */}
        <div
          onClick={nextItem}
          style={{
            borderRadius: theme.borderRadius
          }}
          className="absolute right-0 top-0 bottom-0 w-[17%] bg-slate-800/70 border border-white/10 backdrop-blur-md overflow-hidden cursor-pointer flex items-center justify-center hover:bg-slate-700/80 transition-all z-0"
          title="Next headline"
        >
          <img
            src={nextStory.thumbnail}
            alt="Next peek"
            className="absolute inset-0 w-full h-full object-cover opacity-25 filter blur-[1px]"
          />
          <ChevronRight className="w-4 h-4 text-white z-10" />
        </div>
      </div>

      {/* Pagination dots & Navigation arrows */}
      <div className="flex items-center justify-between px-3 mt-2.5">
        <button
          onClick={prevItem}
          className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white/70 active:scale-95 transition-all"
          title="Previous headline"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {MOCK_CAROUSEL_ITEMS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                onInteraction();
                setCurrentIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex
                  ? 'w-4 bg-white shadow-sm'
                  : 'w-1.5 bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextItem}
          className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white/70 active:scale-95 transition-all"
          title="Next headline"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
