import React from 'react';
import { Plus } from 'lucide-react';
import { Story, User } from '../types';

interface StoriesBarProps {
  stories: Story[];
  currentUser: User;
  onStoryClick: (index: number) => void;
  onAddStoryClick: () => void;
}

export default function StoriesBar({
  stories,
  currentUser,
  onStoryClick,
  onAddStoryClick,
}: StoriesBarProps) {
  // Group stories by user to show unique bubbles like instagram
  // (In modern IG, multiple stories are under one user's bubble, clicking it displays them sequentially).
  // For simplicity and engaging UX, we'll list the user bubbles.
  // Let's group stories by unique username
  const uniqueUsersStories: { [username: string]: Story } = {};
  stories.forEach((story) => {
    if (!uniqueUsersStories[story.user.username]) {
      uniqueUsersStories[story.user.username] = story;
    }
  });

  const uniqueStoriesList = Object.values(uniqueUsersStories);

  return (
    <div className="flex gap-4 items-center overflow-x-auto pb-3 pt-1 scrollbar-none" id="stories-scroll-container">
      {/* Current User Add Story Bubble */}
      <div className="flex flex-col items-center flex-shrink-0 cursor-pointer group" onClick={onAddStoryClick} id="add-story-bubble">
        <div className="relative w-16 h-16 rounded-full p-[2px] border border-gray-200 bg-white mb-1.5 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <img
            src={currentUser.avatar}
            alt="My avatar"
            className="w-full h-full rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 right-0 bg-[#262626] text-white rounded-full p-1 border-2 border-white">
            <Plus className="w-3.5 h-3.5 stroke-[3px]" />
          </div>
        </div>
        <span className="text-[11px] text-gray-500 font-medium tracking-tight text-center truncate max-w-[70px]">
          Cerita Anda
        </span>
      </div>

      {/* Friends Stories Bubbles */}
      {uniqueStoriesList.map((story) => {
        if (story.user.username === currentUser.username) return null; // Skip duplicate self
        
        const isUnread = !story.isViewed;
        // Find main index in original array
        const originalIndex = stories.findIndex((s) => s.id === story.id);

        return (
          <div
            key={story.id}
            className="flex flex-col items-center flex-shrink-0 cursor-pointer group"
            onClick={() => onStoryClick(originalIndex)}
            id={`story-bubble-${story.id}`}
          >
            <div
              className={`w-16 h-16 rounded-full p-[1.5px] mb-1.5 flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
                isUnread
                  ? 'bg-[#262626]'
                  : 'bg-gray-200'
              }`}
            >
              <div className="w-full h-full rounded-full bg-white p-[1.5px] flex items-center justify-center">
                <img
                  src={story.user.avatar}
                  alt={story.user.username}
                  className="w-full h-full rounded-full object-cover animate-fade-in"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <span className="text-[11px] text-[#262626] font-medium tracking-tight text-center truncate max-w-[70px]">
              {story.user.username}
            </span>
          </div>
        );
      })}
    </div>
  );
}
