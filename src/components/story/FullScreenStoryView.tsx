import React, { useState, useEffect } from 'react';
import { MOCK_STORIES } from '../../data/mockData';
import { Heart, MessageSquare, X, ChevronDown, ExternalLink } from 'lucide-react';

interface FullScreenStoryViewProps {
  onClose: () => void;
  onUnlockToBrowser: (url: string) => void;
  onStoryViewCounted: () => void;
}

export const FullScreenStoryView: React.FC<FullScreenStoryViewProps> = ({
  onClose,
  onUnlockToBrowser,
  onStoryViewCounted
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const stories = MOCK_STORIES;
  const currentStory = stories[currentSlideIndex];

  useEffect(() => {
    onStoryViewCounted();
  }, [onStoryViewCounted]);

  // Segmented progress timer
  useEffect(() => {
    setProgress(0);
    const intervalTime = 50;
    const totalSteps = currentStory.durationMs / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setProgress((step / totalSteps) * 100);

      if (step >= totalSteps) {
        clearInterval(timer);
        if (currentSlideIndex < stories.length - 1) {
          setCurrentSlideIndex((prev) => prev + 1);
        } else {
          onClose();
        }
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [currentSlideIndex, currentStory.durationMs, stories.length, onClose]);

  const handleNext = () => {
    if (currentSlideIndex < stories.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-black flex flex-col justify-between overflow-hidden select-none animate-in fade-in duration-300">
      {/* Background Image / Video Simulation */}
      <img
        src={currentStory.imageUrl}
        alt={currentStory.headline}
        className="absolute inset-0 w-full h-full object-cover filter brightness-95"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90 pointer-events-none" />

      {/* Tap targets for navigation (Left 40% prev, Right 60% next) */}
      <div className="absolute inset-0 flex z-10">
        <div
          onClick={handlePrev}
          className="w-[35%] h-full cursor-pointer"
          title="Previous story"
        />
        <div
          onClick={handleNext}
          className="w-[65%] h-full cursor-pointer"
          title="Next story"
        />
      </div>

      {/* Top Segmented Progress Bar & Header Controls (Slide 22 & 32) */}
      <div className="relative z-20 pt-4 px-3 flex flex-col gap-2">
        {/* Segmented Progress Bars */}
        <div className="flex items-center gap-1.5 w-full">
          {stories.map((s, idx) => (
            <div
              key={s.id}
              className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-white transition-all duration-75"
                style={{
                  width:
                    idx < currentSlideIndex
                      ? '100%'
                      : idx === currentSlideIndex
                      ? `${progress}%`
                      : '0%'
                }}
              />
            </div>
          ))}
        </div>

        {/* Story Metadata & Close Header */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-black text-[10px] flex items-center justify-center border border-white/40">
              TN
            </span>
            <span className="text-xs font-bold text-white shadow-sm">
              {currentStory.author}
            </span>
            <span className="text-[10px] text-white/70">· Still Locked</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Swipe Down to Close Indicator (Slide 20) */}
            <button
              onClick={onClose}
              className="p-1 rounded-full bg-black/50 text-white/90 active:bg-black/70 backdrop-blur-md flex items-center gap-1 px-2.5 text-[11px] active:scale-95 transition-all"
            >
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Swipe down to close</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-black/50 text-white/90 active:bg-black/70 backdrop-blur-md active:scale-90 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Content: Bold Short Title & Social Engagement (Slide 22) */}
      <div className="relative z-20 p-5 pb-8 flex flex-col gap-3">
        <h2 className="text-xl font-black text-white leading-tight drop-shadow-lg uppercase tracking-wide">
          {currentStory.headline}
        </h2>
        <p className="text-xs text-white/90 line-clamp-2 leading-relaxed drop-shadow">
          {currentStory.snippet}
        </p>

        {/* Unlock step out link sticker (Slide 20: Step Out - Unlock to go deeper) */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3 text-white text-xs">
            <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              {currentStory.likes}
            </span>
            <span className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
              <MessageSquare className="w-3.5 h-3.5 text-blue-400 fill-blue-400" />
              {currentStory.comments}
            </span>
          </div>

          <button
            onClick={() => onUnlockToBrowser('https://edition.cnn.com/sport/fifa-world-cup')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-black font-extrabold text-xs shadow-xl active:bg-slate-200 active:scale-95 transition-all"
          >
            <span>Full Coverage</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
