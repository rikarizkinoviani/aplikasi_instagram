import React, { useEffect, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { Story } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface StoryViewerModalProps {
  stories: Story[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onViewStory: (storyId: string) => void;
}

export default function StoryViewerModal({
  stories,
  initialIndex,
  isOpen,
  onClose,
  onViewStory,
}: StoryViewerModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const duration = 4000; // 4 seconds per story

  const activeStory = stories[currentIndex];

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Handle viewing story
  useEffect(() => {
    if (activeStory && isOpen) {
      onViewStory(activeStory.id);
    }
    setProgress(0);
  }, [currentIndex, isOpen]);

  // Timer loop for progress bar
  useEffect(() => {
    if (!isOpen || !activeStory || isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const intervalStep = 50; // Update every 50ms
    const totalSteps = duration / intervalStep;
    
    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressIntervalRef.current!);
          handleNextStory();
          return 0;
        }
        return prev + (100 / totalSteps);
      });
    }, intervalStep);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentIndex, isOpen, isPaused]);

  if (!isOpen || !activeStory) return null;

  const handleNextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrevStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setProgress(0);
    }
  };

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="fixed inset-0 bg-[#262626]/90 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none touch-none" id="story-viewer-backdrop">
      {/* Absolute background close area */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Main vertical phone-styled window */}
      <div className="relative w-full max-w-[400px] aspect-[9/16] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-lg flex flex-col justify-between z-10 border border-transparent">
        
        {/* Progress indicators */}
        <div className="absolute top-3 left-3 right-3 flex gap-1 z-30">
          {stories.map((_, idx) => {
            let fillWidth = '0%';
            if (idx < currentIndex) fillWidth = '100%';
            else if (idx === currentIndex) fillWidth = `${progress}%`;

            return (
              <div key={idx} className="h-[2px] flex-1 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-75 ease-linear"
                  style={{ width: fillWidth }}
                />
              </div>
            );
          })}
        </div>

        {/* User profile & controls at top */}
        <div className="absolute top-6 left-3 right-3 flex items-center justify-between z-30 text-white bg-gradient-to-b from-black/50 to-transparent p-2 rounded-t-xl">
          <div className="flex items-center gap-2.5">
            <img
              src={activeStory.user.avatar}
              alt={activeStory.user.username}
              className="w-8 h-8 rounded-full border border-white/40 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-sm font-bold truncate leading-tight tracking-tight shadow-sm">
                @{activeStory.user.username}
              </p>
              <p className="text-[10px] text-white/70 shadow-sm">{activeStory.createdAt}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={togglePause}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
              title={isPaused ? 'Lanjutkan' : 'Jeda'}
              id="story-toggle-pause"
            >
              {isPaused ? <Play className="w-4 h-4 fill-white" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
              id="story-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Story Content Area */}
        <div className="relative flex-1 w-full h-full flex items-center justify-center">
          
          {/* Navigation hotspot triggers (Left & Right halves for tap event) */}
          <div className="absolute top-16 bottom-0 left-0 w-1/4 z-20 cursor-pointer" onClick={handlePrevStory} />
          <div className="absolute top-16 bottom-0 right-0 w-1/4 z-20 cursor-pointer" onClick={handleNextStory} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStory.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.22 }}
              className="w-full h-full"
            >
              {activeStory.mediaType === 'image' ? (
                <img
                  src={activeStory.mediaUrl}
                  alt="Story Content"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center px-8 text-center"
                  style={{ background: activeStory.backgroundColor || 'linear-gradient(to right, #4facfe, #00f2fe)' }}
                >
                  <p className="text-white text-xl font-bold font-sans tracking-tight leading-relaxed drop-shadow-md select-text">
                    {activeStory.textContent}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Desktop Chevron Navigation controls */}
          <div className="absolute inset-y-0 left-2 items-center hidden sm:flex z-30">
            {currentIndex > 0 && (
              <button
                onClick={handlePrevStory}
                className="bg-[#262626]/50 text-white p-1 rounded-full hover:bg-[#262626]/80 transition-colors border-none cursor-pointer"
                id="story-prev-chevron"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
          </div>
          <div className="absolute inset-y-0 right-2 items-center hidden sm:flex z-30">
            {currentIndex < stories.length - 1 && (
              <button
                onClick={handleNextStory}
                className="bg-[#262626]/50 text-white p-1 rounded-full hover:bg-[#262626]/80 transition-colors border-none cursor-pointer"
                id="story-next-chevron"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
