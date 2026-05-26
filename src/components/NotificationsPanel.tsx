import React, { useState } from 'react';
import { Bell, Heart, MessageCircle, Send, UserPlus, CheckCheck, Trash2, Zap, Hourglass } from 'lucide-react';
import { AppNotification } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NotificationsPanelProps {
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
  onToggleRead: (id: string) => void;
  onDeleteNotification: (id: string) => void;
  onSimulateNotification: () => void; // Directly trigger simulation
}

export default function NotificationsPanel({
  notifications,
  onMarkAllAsRead,
  onClearAll,
  onToggleRead,
  onDeleteNotification,
  onSimulateNotification,
}: NotificationsPanelProps) {
  const [filter, setFilter] = useState<'all' | 'like' | 'comment' | 'share' | 'follow'>('all');

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'all') return true;
    return n.type === filter;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-4 h-4 text-red-500 fill-red-500" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4 text-blue-500" />;
      case 'share':
        return <Send className="w-4 h-4 text-indigo-500 -rotate-12" />;
      case 'follow':
        return <UserPlus className="w-4 h-4 text-emerald-500" />;
      default:
        return <Bell className="w-4 h-4 text-neutral-400" />;
    }
  };

  const getFilterClass = (currentFilter: typeof filter) => {
    return `px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
      filter === currentFilter
        ? 'bg-[#262626] text-white shadow-xs'
        : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-[#262626]'
    }`;
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 max-w-lg mx-auto font-sans text-[#262626]" id="notifications-panel-root">
      
      {/* Panel Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-200 mb-4 animate-fadeIn">
        <div>
          <h2 className="text-lg font-bold text-[#262626] flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#262626]" />
            <span>Notifikasi Anda</span>
            {unreadCount > 0 && (
              <span className="text-[9px] bg-[#262626] text-white font-bold px-2 py-0.5 rounded-md animate-pulse">
                {unreadCount} BARU
              </span>
            )}
          </h2>
          <p className="text-xs text-gray-400 font-medium mt-0.5">Pantau komentar, suka, dan pembagian hasil karya Anda.</p>
        </div>

        {/* Real-time simulation action button */}
        <button
          onClick={onSimulateNotification}
          className="flex items-center gap-1.5 px-3 py-2 bg-[#262626] hover:opacity-90 text-white rounded-xl text-xs font-bold shadow-xs transition-colors shrink-0 cursor-pointer"
          title="Simulasikan interaksi pengguna lain"
          id="notif-simulate-btn"
        >
          <Zap className="w-3.5 h-3.5 text-white" />
          <span>Simulasi Aktivitas</span>
        </button>
      </div>

      {/* Quick Action Bar */}
      <div className="flex items-center justify-between gap-2 mb-4">
        {/* Filters */}
        <div className="flex gap-1.5 overflow-x-auto scrollbar-none pb-1">
          <button onClick={() => setFilter('all')} className={getFilterClass('all')}>Semua</button>
          <button onClick={() => setFilter('like')} className={getFilterClass('like')}>Suka</button>
          <button onClick={() => setFilter('comment')} className={getFilterClass('comment')}>Komen</button>
          <button onClick={() => setFilter('share')} className={getFilterClass('share')}>Share</button>
          <button onClick={() => setFilter('follow')} className={getFilterClass('follow')}>Follow</button>
        </div>

        {/* Global actions */}
        <div className="flex gap-2 shrink-0">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllAsRead}
              className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-500 hover:text-[#262626] transition-colors cursor-pointer"
              title="Tandai semua telah dibaca"
              id="notif-read-all"
            >
              <CheckCheck className="w-4 h-4" />
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={onClearAll}
              className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
              title="Hapus semua riwayat"
              id="notif-clear-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-2.5 min-h-[250px] max-h-[420px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((n) => (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={`p-3 rounded-xl border flex items-start gap-3 transition-all relative group/item ${
                  n.isRead
                    ? 'bg-white border-gray-100 hover:bg-gray-50/50'
                    : 'bg-gray-50/50 border-gray-200 hover:bg-gray-50/80 ring-1 ring-gray-100/30'
                }`}
                id={`notif-item-${n.id}`}
              >
                {/* Circular indicator for Unread */}
                {!n.isRead && (
                  <span className="absolute left-[3px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#262626] rounded-full" />
                )}

                {/* Sender Avatar */}
                <img
                  src={n.user.avatar}
                  alt={n.user.username}
                  className="w-9 h-9 rounded-full object-cover ring-2 ring-white select-none shrink-0"
                  referrerPolicy="no-referrer"
                />

                {/* Content Details */}
                <div className="flex-1 min-w-0 pr-6">
                  <div className="text-xs">
                    <span
                      onClick={() => onToggleRead(n.id)}
                      className="font-bold text-[#262626] hover:underline cursor-pointer"
                    >
                      @{n.user.username}
                    </span>{' '}
                    <span className="text-[#262626]/80 leading-relaxed font-sans">{n.text}</span>
                  </div>
                  <span className="text-[9px] text-gray-400 font-bold block mt-1 flex items-center gap-1">
                    <Hourglass className="w-3 h-3 text-gray-350" /> {n.createdAt}
                  </span>
                </div>

                {/* Right side: Associated Post Preview OR Follow Icon */}
                <div className="shrink-0 flex items-center gap-1.5 self-center">
                  {n.post ? (
                    <img
                      src={n.post.imageUrl}
                      alt="Post visual preview"
                      className="w-8 h-8 object-cover rounded-md border border-gray-200"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200">
                      {getIcon(n.type)}
                    </div>
                  )}

                  {/* Individual Delete Button on Hover */}
                  <button
                    onClick={() => onDeleteNotification(n.id)}
                    className="p-1 text-gray-300 hover:text-red-500 rounded transition-all md:opacity-0 md:group-hover/item:opacity-100 cursor-pointer"
                    title="Hapus notifikasi"
                    id={`notif-delete-single-${n.id}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center text-gray-400">
              <div className="p-3 bg-gray-50 rounded-xl mb-3 border border-gray-150">
                <Bell className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-xs font-bold text-gray-505">Tidak ada notifikasi harian</p>
              <p className="text-[11px] text-gray-400 font-medium max-w-[200px] mt-0.5">
                Coba simulasikan aktivitas dari tombol di atas!
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
