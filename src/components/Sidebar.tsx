import React from 'react';
import { Home, Search, Compass, Heart, SquarePlus, User, Sparkles, Bell } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  unreadCount: number;
  openCreateModal: () => void;
  currentUser: {
    username: string;
    fullName: string;
    avatar: string;
  };
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  unreadCount,
  openCreateModal,
  currentUser,
}: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'explore', label: 'Jelajahi', icon: Compass },
    { id: 'notifications', label: 'Notifikasi', icon: Bell, badge: unreadCount },
    { id: 'profile', label: 'Profil Saya', icon: User },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-64 border-r border-gray-200 bg-white p-6 z-20 justify-between font-sans text-[#262626]">
        <div>
          {/* Logo */}
          <div className="py-2 mb-10 cursor-pointer" onClick={() => setActiveTab('home')}>
            <h1 className="text-2xl font-black tracking-tighter text-[#262626] flex items-center gap-1.5 select-none">
              InstaLite <span className="text-[10px] bg-[#262626] text-white rounded px-1.5 py-0.5 tracking-normal font-bold">PRO</span>
            </h1>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl text-left text-sm transition-all duration-150 group relative ${
                    isActive
                      ? 'bg-gray-50 text-[#262626] font-semibold'
                      : 'text-gray-605 text-[#262626]/80 hover:bg-gray-50 hover:text-[#262626]'
                  }`}
                  id={`sidebar-tab-${item.id}`}
                >
                  <Icon
                    className={`w-5.5 h-5.5 transition-transform duration-150 ${
                      isActive ? 'text-[#262626] stroke-[2.2px]' : 'text-gray-500 group-hover:text-[#262626]'
                    }`}
                  />
                  <span>{item.label}</span>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Create Post Button */}
            <button
              onClick={openCreateModal}
              className="w-full flex items-center gap-4 p-3 rounded-xl text-left text-sm text-[#262626]/80 hover:bg-gray-50 hover:text-[#262626] transition-all duration-150 mt-1"
              id="sidebar-create-btn"
            >
              <SquarePlus className="w-5.5 h-5.5 text-gray-500 group-hover:text-[#262626]" />
              <span>Buat Posting</span>
            </button>
          </nav>
        </div>

        {/* User Mini Profile */}
        <div
          onClick={() => setActiveTab('profile')}
          className="flex items-center gap-3 p-3 rounded-xl border border-gray-150 hover:bg-gray-50 cursor-pointer transition-all duration-150"
          id="sidebar-profile-card"
        >
          <div className="w-8 h-8 rounded-full border border-gray-200 p-[1px]">
            <img
              src={currentUser.avatar}
              alt={currentUser.username}
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-[#262626] truncate">@{currentUser.username}</p>
            <p className="text-[10px] text-gray-400 truncate">{currentUser.fullName}</p>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-gray-200 bg-white px-6 py-2 flex items-center justify-between z-30">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
            activeTab === 'home' ? 'text-[#262626] scale-105' : 'text-gray-400'
          }`}
          id="mobile-tab-home"
        >
          <Home className="w-5.5 h-5.5 stroke-[2px]" />
        </button>

        <button
          onClick={() => setActiveTab('explore')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform ${
            activeTab === 'explore' ? 'text-[#262626] scale-105' : 'text-gray-400'
          }`}
          id="mobile-tab-explore"
        >
          <Compass className="w-5.5 h-5.5 stroke-[2px]" />
        </button>

        <button
          onClick={openCreateModal}
          className="flex flex-col items-center justify-center p-2 rounded-full bg-[#262626] text-white shadow-xs -translate-y-4 hover:scale-110 active:scale-95 transition-all duration-150"
          id="mobile-tab-create"
        >
          <SquarePlus className="w-5.5 h-5.5 stroke-[2px]" />
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex flex-col items-center justify-center p-2 rounded-lg transition-transform relative ${
            activeTab === 'notifications' ? 'text-[#262626] scale-105' : 'text-gray-400'
          }`}
          id="mobile-tab-notif"
        >
          <Bell className="w-5.5 h-5.5 stroke-[2px]" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full animate-pulse" />
          )}
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center justify-center p-0.5 transition-all ${
            activeTab === 'profile' ? 'scale-105 ring-2 ring-neutral-900' : 'scale-100'
          } rounded-full`}
          id="mobile-tab-profile"
        >
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-5.5 h-5.5 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
        </button>
      </nav>
    </>
  );
}
