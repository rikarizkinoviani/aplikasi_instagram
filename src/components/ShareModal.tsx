import React, { useState } from 'react';
import { X, Copy, Check, Send } from 'lucide-react';
import { User, Post } from '../types';
import { MOCK_USERS } from '../mockData';

interface ShareModalProps {
  post: Post;
  isOpen: boolean;
  onClose: () => void;
  onShareSuccess: (shareType: string, target?: string) => void;
}

export default function ShareModal({
  post,
  isOpen,
  onClose,
  onShareSuccess,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [sentTo, setSentTo] = useState<string[]>([]);

  if (!isOpen) return null;

  const simulatedUrl = `https://instalite/p/${post.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(simulatedUrl);
    setCopied(true);
    onShareSuccess('Salin Tautan');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToFriend = (username: string) => {
    if (sentTo.includes(username)) return;

    setSentTo((prev) => [...prev, username]);
    onShareSuccess('Kirim Teman', username);
  };

  const shareTargets = [
    { name: 'WhatsApp', color: 'bg-emerald-500 hover:bg-emerald-600', icon: '📞' },
    { name: 'Twitter', color: 'bg-sky-500 hover:bg-sky-600', icon: '🐦' },
    { name: 'Facebook', color: 'bg-indigo-600 hover:bg-indigo-700', icon: '👥' },
    { name: 'Telegram', color: 'bg-blue-400 hover:bg-blue-500', icon: '✈️' },
  ];

  return (
    <div className="fixed inset-0 bg-[#262626]/40 backdrop-blur-xs flex items-center justify-center z-50 p-4 font-sans" id="share-modal-backdrop">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white w-full max-w-sm rounded-xl shadow-lg overflow-hidden z-15 border border-gray-200 flex flex-col max-h-[500px] text-[#262626]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h3 className="font-bold text-[#262626] text-base">Bagikan</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-50 transition-colors cursor-pointer" id="share-close-btn">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 flex-1 overflow-y-auto space-y-5">
          {/* Copy link input row */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Tautan Kiriman</p>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={simulatedUrl}
                className="flex-1 bg-white border border-gray-200 rounded-xl px-3.5 py-2 text-xs text-gray-450 focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="bg-[#262626] hover:opacity-90 text-white rounded-xl px-4 py-2 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                id="share-copy-btn"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Salin'}</span>
              </button>
            </div>
          </div>

          {/* Quick External Actions */}
          <div className="space-y-1.5 font-sans">
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Bagikan ke Media Lain</p>
            <div className="grid grid-cols-4 gap-2">
              {shareTargets.map((target) => (
                <button
                  key={target.name}
                  onClick={() => onShareSuccess(target.name)}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-150 cursor-pointer`}
                  id={`share-external-${target.name}`}
                >
                  <span className="text-lg mb-1">{target.icon}</span>
                  <span className="text-[9px] font-bold text-gray-500">{target.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Share with Friends List */}
          <div className="space-y-1.5 font-sans">
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Kirim ke Teman Terdekat</p>
            <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
              {MOCK_USERS.map((friend) => {
                const alreadySent = sentTo.includes(friend.username);
                return (
                  <div key={friend.id} className="flex items-center justify-between p-1.5 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={friend.avatar}
                        alt={friend.username}
                        className="w-8 h-8 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#262626]">@{friend.username}</p>
                        <p className="text-[10px] text-gray-400">{friend.fullName}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSendToFriend(friend.username)}
                      disabled={alreadySent}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all duration-200 cursor-pointer ${
                        alreadySent
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-transparent'
                          : 'bg-[#262626] text-white hover:opacity-90 shadow-xs'
                      }`}
                      id={`share-friend-send-${friend.username}`}
                    >
                      {alreadySent ? 'Terkirim' : 'Kirim'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
