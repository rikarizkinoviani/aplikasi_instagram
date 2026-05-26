import React, { useState } from 'react';
import { Search, Compass, Heart, MessageCircle, MapPin, Sparkles, Star } from 'lucide-react';
import { Post, User } from '../types';

interface ExploreTabProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onPostClick?: (post: Post) => void;
}

const CATEGORIES = ['Semua', 'Travel ✈️', 'Kuliner 🍜', 'Coding 💻', 'Alam 🏔️', 'Fotografi 📸'];

// Curated high quality explore posts to enrich the visual discovery grid!
const EXPLORE_PRESETS = [
  {
    id: 'exp_1',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    likesCount: 540,
    commentsCount: 18,
    category: 'Kuliner 🍜',
    location: 'Pizza Paradiso, Rome'
  },
  {
    id: 'exp_2',
    imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&auto=format&fit=crop&q=80',
    likesCount: 924,
    commentsCount: 42,
    category: 'Travel ✈️',
    location: 'Venice, Italy'
  },
  {
    id: 'exp_3',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    likesCount: 382,
    commentsCount: 11,
    category: 'Coding 💻',
    location: 'Workspace, BSD'
  },
  {
    id: 'exp_4',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&auto=format&fit=crop&q=80',
    likesCount: 1205,
    commentsCount: 88,
    category: 'Alam 🏔️',
    location: 'Switzerland Alps'
  },
  {
    id: 'exp_5',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop&q=80',
    likesCount: 711,
    commentsCount: 14,
    category: 'Alam 🏔️',
    location: 'Redwood Forests, CA'
  },
  {
    id: 'exp_6',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&auto=format&fit=crop&q=80',
    likesCount: 812,
    commentsCount: 29,
    category: 'Coding 💻',
    location: 'Tech Hub, Tokyo'
  },
  {
    id: 'exp_7',
    imageUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=80',
    likesCount: 1650,
    commentsCount: 154,
    category: 'Travel ✈️',
    location: 'Eiffel Tower, Paris'
  },
  {
    id: 'exp_8',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80',
    likesCount: 490,
    commentsCount: 9,
    category: 'Kuliner 🍜',
    location: 'Street Food Market'
  },
  {
    id: 'exp_9',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    likesCount: 654,
    commentsCount: 31,
    category: 'Fotografi 📸',
    location: 'Studio Loft'
  }
];

export default function ExploreTab({
  posts,
  onLike,
  onPostClick,
}: ExploreTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  // Combine both user-posted dynamic feeds and explore presets to create a mammoth-sized showcase!
  const combinedItems = [
    ...posts.map(p => ({
      id: p.id,
      imageUrl: p.imageUrl,
      likesCount: p.likesCount,
      commentsCount: p.comments.length,
      category: p.caption.toLowerCase().includes('kopi') || p.caption.toLowerCase().includes('code') || p.caption.toLowerCase().includes('codeline') ? 'Coding 💻' :
                p.caption.toLowerCase().includes('santai') || p.caption.toLowerCase().includes('pantai') ? 'Travel ✈️' :
                p.caption.toLowerCase().includes('gunung') || p.caption.toLowerCase().includes('puncak') ? 'Alam 🏔️' :
                p.caption.toLowerCase().includes('kuliner') || p.caption.toLowerCase().includes('makan') ? 'Kuliner 🍜' : 'Fotografi 📸',
      location: p.location || 'Indonesia'
    })),
    ...EXPLORE_PRESETS
  ];

  // Map to exclude duplicates if the user re-adds
  const uniqueItems = Array.from(new Map(combinedItems.map(item => [item.imageUrl, item])).values());

  const filteredItems = uniqueItems.filter((item) => {
    const matchesCategory = activeCategory === 'Semua' || item.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6" id="explore-tab-root">
      
      {/* Search Header */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
          <input
            type="text"
            placeholder="Cari lokasi, kategori (e.g. Travel, Coding, Alam)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-3 text-xs text-[#262626] placeholder-gray-400 focus:ring-1 focus:ring-gray-100 focus:border-[#262626] outline-none transition-all"
            id="explore-search-input"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none" id="explore-categories-bar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#262626] text-white shadow-xs'
                  : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-[#262626]'
              }`}
              id={`explore-cat-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Explore Grid Display */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3" id="explore-items-grid">
          {filteredItems.map((item, idx) => {
            // Instagram double row layout visual interest:
            // Every 5th item spans 2 columns or rows
            const isFeat = idx % 7 === 2;
            const itemClass = `relative rounded-xl overflow-hidden bg-gray-50 border border-gray-200 group cursor-pointer aspect-square ${
              isFeat ? 'col-span-2 row-span-2 aspect-auto h-full min-h-[180px] sm:min-h-[290px]' : ''
            }`;

            return (
              <div
                key={item.id}
                className={itemClass}
                id={`explore-item-${item.id}`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.location}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle tag at top of explore item */}
                <div className="absolute top-2.5 left-2.5 bg-black/55 backdrop-blur-md px-2 py-0.5  rounded-md flex items-center gap-1">
                  <span className="text-[9px] text-white font-semibold">{item.category}</span>
                </div>

                {/* Interactive elegant stats overlay on hover */}
                <div className="absolute inset-0 bg-[#262626]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex flex-col justify-end p-3 text-white select-none">
                  
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <MapPin className="w-3 h-3 text-neutral-200 shrink-0" />
                    <span className="text-[9px] font-bold truncate max-w-[120px]">{item.location}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 fill-white text-white" />
                      <span className="text-xs font-semibold">{item.likesCount}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5 fill-white text-white" />
                      <span className="text-xs font-semibold">{item.commentsCount}</span>
                    </div>
                  </div>
                </div>

                {/* Corner Star Badge for Featured Visual Interest */}
                {isFeat && (
                  <div className="absolute top-2.5 right-2.5 bg-[#262626] text-white p-1 rounded-full shadow-xs">
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center text-neutral-400">
          <div className="p-3 bg-neutral-50 rounded-full mb-3 border border-neutral-100">
            <Compass className="w-6 h-6 text-neutral-300 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <p className="text-sm font-bold text-neutral-500">Tidak ada hasil ditemukan</p>
          <p className="text-xs text-neutral-400 mt-0.5 max-w-[200px]">
            Cari tagar lain atau ganti filter kategori aktif Anda.
          </p>
        </div>
      )}
    </div>
  );
}
