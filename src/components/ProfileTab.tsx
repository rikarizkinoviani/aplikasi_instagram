import React, { useState } from 'react';
import { Grid, Bookmark, Edit, Check, X, Camera, Heart, MessageCircle } from 'lucide-react';
import { User, Post } from '../types';

interface ProfileTabProps {
  currentUser: User;
  posts: Post[];
  onUpdateProfile: (username: string, fullName: string, avatar: string, bio: string) => void;
}

export default function ProfileTab({
  currentUser,
  posts,
  onUpdateProfile,
}: ProfileTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<'posts' | 'saved'>('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(currentUser.username);
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [bio, setBio] = useState('🇮🇩 Mahasiswa Teknik Informatika | Desain Grafis & UI enthusiast. Coffee lover ☕️💻 Share stories!');

  // Filter posts created by the current user (e.g., dynamically added)
  const myPosts = posts.filter((post) => post.user.id === currentUser.id);

  // Saved/bookmarked posts
  const savedPosts = posts.filter((post) => post.isSaved);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(username.trim() || currentUser.username, fullName.trim() || currentUser.fullName, avatar.trim() || currentUser.avatar, bio);
    setIsEditing(false);
  };

  const handleReset = () => {
    setUsername(currentUser.username);
    setFullName(currentUser.fullName);
    setAvatar(currentUser.avatar);
    setIsEditing(false);
  };

  const displayedPosts = activeSubTab === 'posts' ? myPosts : savedPosts;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 font-sans text-[#262626]" id="profile-tab-root">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14 pb-8 border-b border-gray-200">
        
        {/* Profile Avatar Circle */}
        <div className="relative group shrink-0" id="profile-avatar-container">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover ring-4 ring-gray-100 shadow-xs group-hover:scale-102 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
          {isEditing && (
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
              <Camera className="w-5 h-5 text-white/85" />
            </div>
          )}
        </div>

        {/* Profile details */}
        <div className="flex-1 w-full text-center md:text-left space-y-4">
          {!isEditing ? (
            <>
              {/* Row 1: Username & Edit button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-center md:justify-start gap-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#262626] tracking-tight">
                  @{currentUser.username}
                </h2>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-[#262626] rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 mx-auto md:mx-0 cursor-pointer"
                  id="profile-edit-btn"
                >
                  <Edit className="w-3.5 h-3.5 text-[#262626]" />
                  <span>Edit Profil</span>
                </button>
              </div>

              {/* Row 2: Stats */}
              <div className="flex justify-center md:justify-start gap-8 py-1 select-none">
                <div className="text-center md:text-left">
                  <span className="font-extrabold text-[#262626] block sm:inline">{myPosts.length}</span>{' '}
                  <span className="text-xs text-gray-400 font-bold block sm:inline">kiriman</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="font-extrabold text-[#262626] block sm:inline">1.824</span>{' '}
                  <span className="text-xs text-gray-400 font-bold block sm:inline">pengikut</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="font-extrabold text-[#262626] block sm:inline">492</span>{' '}
                  <span className="text-xs text-gray-400 font-bold block sm:inline">mengikuti</span>
                </div>
              </div>

              {/* Row 3: Name & Bio */}
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#262626]">{currentUser.fullName}</p>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed max-w-md mx-auto md:mx-0 whitespace-pre-line">
                  {bio}
                </p>
              </div>
            </>
          ) : (
              <form onSubmit={handleSaveProfile} className="space-y-3.5 p-5 bg-white rounded-xl border border-gray-200">
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Edit Informasi Profil</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-[#262626] outline-none focus:border-[#262626] transition-all"
                    placeholder="Username baru"
                    required
                  />
                </div>
                <div className="space-y-1 text-left">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">Nama Lengkap</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-[#262626] outline-none focus:border-[#262626] transition-all"
                    placeholder="Nama lengkap"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Alamat URL Foto Avatar</label>
                <input
                  type="url"
                  value={avatar}
                  onChange={(e) => setAvatar(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-[#262626] outline-none focus:border-[#262626] transition-all"
                  placeholder="Link url foto profil"
                />
              </div>

              <div className="space-y-1 text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Biografi Singkat</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs text-[#262626] outline-none focus:border-[#262626] resize-none transition-all"
                  placeholder="Tulis bio profil Anda disini..."
                  maxLength={160}
                />
              </div>

              <div className="flex gap-2.5 pt-1.5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-2 text-xs font-bold text-gray-500 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 text-xs font-bold bg-[#262626] hover:opacity-90 text-white rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
                  id="profile-save-submit"
                >
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Grid Grid/Bookmark Tabs selection */}
      <div className="flex justify-center border-b border-gray-200 mb-6" id="profile-tabs-header">
        <button
          onClick={() => setActiveSubTab('posts')}
          className={`flex items-center gap-2 py-4 px-5 border-b-2 text-xs font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer ${
            activeSubTab === 'posts'
              ? 'border-[#262626] text-[#262626]'
              : 'border-transparent text-gray-400 hover:text-gray-700'
          }`}
          id="profile-posts-tab"
        >
          <Grid className="w-4 h-4" />
          <span>Postingan Saya ({myPosts.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('saved')}
          className={`flex items-center gap-2 py-4 px-5 border-b-2 text-xs font-bold tracking-wider uppercase transition-all duration-150 cursor-pointer ${
            activeSubTab === 'saved'
              ? 'border-[#262626] text-[#262626]'
              : 'border-transparent text-gray-400 hover:text-gray-700'
          }`}
          id="profile-saved-tab"
        >
          <Bookmark className="w-4 h-4" />
          <span>Disimpan ({savedPosts.length})</span>
        </button>
      </div>

      {/* Grid Content List */}
      {displayedPosts.length > 0 ? (
        <div className="grid grid-cols-3 gap-1.5 sm:gap-4" id="profile-posts-grid">
          {displayedPosts.map((post) => (
            <div
              key={post.id}
              className="relative aspect-square rounded-xl overflow-hidden bg-gray-50 border border-gray-200 group/grid cursor-pointer"
              id={`profile-grid-item-${post.id}`}
            >
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover/grid:scale-102"
                referrerPolicy="no-referrer"
              />
              
              {/* Hover Overlay displaying stats */}
              <div className="absolute inset-0 bg-[#262626]/55 opacity-0 group-hover/grid:opacity-100 transition-opacity duration-150 flex items-center justify-center gap-5 text-white select-none">
                <div className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-white text-white" />
                  <span className="text-xs font-bold">{post.likesCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 fill-white text-white" />
                  <span className="text-xs font-bold">{post.comments.length}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center text-gray-400 bg-gray-50 rounded-xl border border-gray-200">
          <div className="p-3 bg-white rounded-full border border-gray-200 mb-3.5">
            {activeSubTab === 'posts' ? <Grid className="w-5 h-5 text-gray-400" /> : <Bookmark className="w-5 h-5 text-gray-400" />}
          </div>
          <p className="text-sm font-bold text-gray-500">
            {activeSubTab === 'posts' ? 'Belum ada kiriman foto' : 'Belum ada foto tersimpan'}
          </p>
          <p className="text-xs text-gray-400 mt-0.5 max-w-[220px]">
            {activeSubTab === 'posts'
              ? 'Mulai buat kiriman foto menarik Anda sekarang juga!'
              : 'Simpan kiriman foto orang lain di beranda untuk melihatnya di sini.'}
          </p>
        </div>
      )}
    </div>
  );
}
