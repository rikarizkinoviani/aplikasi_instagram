import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, MessageSquare, Compass, Bell, User, Plus, Heart, Trash2, CheckCircle, Info } from 'lucide-react';

import Sidebar from './components/Sidebar';
import StoriesBar from './components/StoriesBar';
import StoryViewerModal from './components/StoryViewerModal';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import StoryCreateModal from './components/StoryCreateModal';
import NotificationsPanel from './components/NotificationsPanel';
import ProfileTab from './components/ProfileTab';
import ExploreTab from './components/ExploreTab';

import {
  INITIAL_POSTS,
  INITIAL_STORIES,
  INITIAL_NOTIFICATIONS,
  CURRENT_USER,
  MOCK_USERS
} from './mockData';
import { Post, Story, AppNotification, User as AppUser } from './types';

export default function App() {
  // Core state synced with localStorage for instant mock persistence!
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('instalite_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [stories, setStories] = useState<Story[]>(() => {
    const saved = localStorage.getItem('instalite_stories');
    return saved ? JSON.parse(saved) : INITIAL_STORIES;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('instalite_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [currentUser, setCurrentUser] = useState<AppUser>(() => {
    const saved = localStorage.getItem('instalite_current_user');
    return saved ? JSON.parse(saved) : CURRENT_USER;
  });

  // UI state
  const [activeTab, setActiveTab] = useState<'home' | 'explore' | 'notifications' | 'profile'>('home');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [isCreateStoryOpen, setIsCreateStoryOpen] = useState(false);
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  
  // Real-time toast alerts
  const [globalToast, setGlobalToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('instalite_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('instalite_stories', JSON.stringify(stories));
  }, [stories]);

  useEffect(() => {
    localStorage.setItem('instalite_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('instalite_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  // Toast trigger helper
  const triggerToast = (message: string, type: 'success' | 'info' = 'success') => {
    setGlobalToast({ message, type });
    setTimeout(() => setGlobalToast(null), 3500);
  };

  // 1. Post functions
  const handleLikePost = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const updatedLikeState = !post.isLiked;
          const nextLikesCount = updatedLikeState ? post.likesCount + 1 : post.likesCount - 1;

          // Trigger simulated notification to the author if you liked their post
          if (updatedLikeState && post.user.id !== currentUser.id) {
            const newNotif: AppNotification = {
              id: `notif_dynamic_like_${Date.now()}`,
              type: 'like',
              user: currentUser,
              post: { id: post.id, imageUrl: post.imageUrl },
              text: 'menyukai postingan Anda.',
              createdAt: 'Baru saja',
              isRead: false,
            };
            setNotifications((prev) => [newNotif, ...prev]);
          }

          return { ...post, isLiked: updatedLikeState, likesCount: nextLikesCount };
        }
        return post;
      })
    );
  };

  const handleCommentPost = (postId: string, commentText: string) => {
    const newComment = {
      id: `comment_${Date.now()}`,
      userId: currentUser.id,
      username: currentUser.username,
      avatar: currentUser.avatar,
      text: commentText,
      createdAt: 'Baru saja',
    };

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          // Trigger simulated notification to owner of the post
          if (post.user.id !== currentUser.id) {
            const newNotif: AppNotification = {
              id: `notif_dynamic_comment_${Date.now()}`,
              type: 'comment',
              user: currentUser,
              post: { id: post.id, imageUrl: post.imageUrl },
              text: `mengomentari: "${commentText.length > 35 ? commentText.substring(0, 35) + '...' : commentText}"`,
              createdAt: 'Baru saja',
              isRead: false,
            };
            setNotifications((prev) => [newNotif, ...prev]);
          }
          return { ...post, comments: [...post.comments, newComment] };
        }
        return post;
      })
    );
    triggerToast('Komentar berhasil diposting!');
  };

  const handleSharePost = (postId: string, shareType: string, targetFriend?: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return { ...post, sharesCount: post.sharesCount + 1 };
        }
        return post;
      })
    );
  };

  const handleSavePost = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return { ...post, isSaved: !post.isSaved };
        }
        return post;
      })
    );
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: post.comments.filter((c) => c.id !== commentId),
          };
        }
        return post;
      })
    );
    triggerToast('Komentar dihapus.', 'info');
  };

  const handleCreatePost = (data: { imageUrl: string; caption: string; location: string }) => {
    const newPost: Post = {
      id: `post_user_${Date.now()}`,
      user: currentUser,
      imageUrl: data.imageUrl,
      caption: data.caption,
      likesCount: 0,
      comments: [],
      sharesCount: 0,
      createdAt: 'Baru saja',
      location: data.location || undefined,
      isLiked: false,
      isSaved: false,
    };

    setPosts((prev) => [newPost, ...prev]);
    setActiveTab('home');
    triggerToast('Kiriman foto Anda berhasil diunggah! 🌟');
  };

  // 2. Story functions
  const handleCreateStory = (data: {
    mediaType: 'image' | 'text';
    backgroundColor?: string;
    textContent?: string;
    mediaUrl?: string;
  }) => {
    const newStory: Story = {
      id: `story_user_${Date.now()}`,
      user: currentUser,
      mediaType: data.mediaType,
      backgroundColor: data.backgroundColor,
      textContent: data.textContent,
      mediaUrl: data.mediaUrl,
      createdAt: 'Baru saja',
      isViewed: false,
    };

    setStories((prev) => [newStory, ...prev]);
    triggerToast('Cerita harian Anda berhasil diunggah! Lihat di bagian atas.');
  };

  const handleViewStory = (storyId: string) => {
    setStories((prevStories) =>
      prevStories.map((story) => {
        if (story.id === storyId) {
          return { ...story, isViewed: true };
        }
        return story;
      })
    );
  };

  // 3. Notification actions
  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    triggerToast('Semua notifikasi ditandai dibaca!');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    triggerToast('Riwayat notifikasi dibersihkan.', 'info');
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    );
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // 4. Simulated Notification engine (Real-time trigger simulation)
  const handleSimulateNotification = () => {
    const randFriend = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
    const activities: Array<'like' | 'comment' | 'share' | 'follow'> = [
      'like',
      'comment',
      'share',
      'follow',
    ];
    const randActivity = activities[Math.floor(Math.random() * activities.length)];

    let textStr = '';
    let associatedPost: { id: string; imageUrl: string } | undefined = undefined;

    // Relate it to your posts if any exist, otherwise default to a nice Unsplash mock
    const myPosts = posts.filter((p) => p.user.id === currentUser.id);
    const targetPostImg =
      myPosts.length > 0
        ? myPosts[0].imageUrl
        : 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&auto=format&fit=crop&q=80';
    const targetPostId = myPosts.length > 0 ? myPosts[0].id : 'post_mock_default';

    switch (randActivity) {
      case 'like':
        textStr = 'menyukai foto Anda.';
        associatedPost = { id: targetPostId, imageUrl: targetPostImg };
        break;
      case 'comment':
        const commentSamples = [
          'Keren banget fotonya kak! 😍',
          'Vibes post ini dapet banget, asik!',
          'Ga pernah bosen liat postinganmu! 👏🏼',
          'Rekomendasi preset fotonya dong!',
        ];
        textStr = `mengomentari: "${commentSamples[Math.floor(Math.random() * commentSamples.length)]}"`;
        associatedPost = { id: targetPostId, imageUrl: targetPostImg };
        break;
      case 'share':
        textStr = 'membagikan kiriman Anda ke dalam Cerita miliknya.';
        associatedPost = { id: targetPostId, imageUrl: targetPostImg };
        break;
      case 'follow':
        textStr = 'mulai mengikuti Anda.';
        break;
    }

    const simulatedNotif: AppNotification = {
      id: `notif_simulated_${Date.now()}`,
      type: randActivity,
      user: randFriend,
      post: associatedPost,
      text: textStr,
      createdAt: 'Baru saja',
      isRead: false,
    };

    setNotifications((prev) => [simulatedNotif, ...prev]);
    
    // Dispatches floating real-time UI notification trigger toast in home tab
    triggerToast(
      `Notifikasi Baru dari @${randFriend.username}: "${textStr.length > 30 ? textStr.substring(0, 30) + '...' : textStr}"`
    );
  };

  // 5. Update Profile details
  const handleUpdateProfile = (newUsername: string, newFullName: string, newAvatar: string, newBio: string) => {
    setCurrentUser({
      id: currentUser.id,
      username: newUsername,
      fullName: newFullName,
      avatar: newAvatar,
    });
    triggerToast('Informasi profil berhasil disimpan 💾');
  };

  const unreadNotifCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="bg-[#fafafa] min-h-screen text-[#262626] font-sans pb-20 md:pb-0 md:pl-64 flex flex-col justify-between" id="applet-viewport">
      
      {/* Dynamic Global Toast Alert */}
      <AnimatePresence>
        {globalToast && (
          <motion.div
            initial={{ opacity: 0, x: 50, y: 15 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="fixed top-5 right-5 z-55 rounded-xl p-4 shadow-xl flex items-center gap-3 max-w-sm border border-gray-200 bg-white text-[#262626]"
            id="global-dynamic-toast"
          >
            {globalToast.type === 'success' ? (
              <CheckCircle className="w-5 h-5 text-neutral-900 shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-gray-500 shrink-0" />
            )}
            <div className="flex-1">
              <p className="text-xs font-semibold leading-relaxed">{globalToast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkles decorative element */}
      <div className="fixed top-6 right-6 hidden md:flex items-center gap-2 bg-white/80 backdrop-blur-md border border-gray-200 px-3.5 py-2 rounded-xl shadow-xs z-10 text-xs text-neutral-500 font-bold select-none">
        <Sparkles className="w-3.5 h-3.5 text-neutral-700 animate-pulse" />
        <span>InstaLite v1.2</span>
      </div>

      {/* Main Container Wrapper */}
      <div className="flex-1 w-full max-w-4xl mx-auto flex">
        
        {/* Navigation panel */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          unreadCount={unreadNotifCount}
          openCreateModal={() => setIsCreatePostOpen(true)}
          currentUser={currentUser}
        />

        {/* Dynamic Nav Tabs Core Router Grid */}
        <main className="flex-1 px-4 sm:px-6 py-6 md:py-8 w-full">
          
          {/* Header Mobile Phone Title (Top Bar) */}
          <div className="md:hidden flex items-center justify-between border-b border-gray-200 bg-white/80 backdrop-blur-md h-14 px-4 sticky top-0 z-35 -mx-4 -mt-6 mb-6">
            <h1 className="text-xl font-black tracking-tighter text-[#262626] font-sans">
              InstaLite
            </h1>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsCreateStoryOpen(true)}
                className="p-1.5 text-neutral-600 hover:text-neutral-900 rounded-full hover:bg-neutral-50 cursor-pointer"
                title="Buat Cerita"
              >
                <Plus className="w-5 h-5 stroke-[2.5px]" />
              </button>
              <button
                onClick={handleSimulateNotification}
                className="p-1.5 text-neutral-600 hover:text-neutral-900 rounded-full hover:bg-neutral-50 cursor-pointer"
                title="Simulasi Interaksi"
              >
                <Sparkles className="w-5 h-5 text-[#262626]" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.22 }}
              className="w-full"
            >
              {activeTab === 'home' && (
                <div className="space-y-6" id="home-feed-view">
                   {/* Stories container card layout */}
                  <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs max-w-lg mx-auto">
                    <StoriesBar
                      stories={stories}
                      currentUser={currentUser}
                      onStoryClick={(index) => setActiveStoryIdx(index)}
                      onAddStoryClick={() => setIsCreateStoryOpen(true)}
                    />
                  </div>

                  {/* Posts dynamic list */}
                  {posts.length > 0 ? (
                    <div className="space-y-6" id="posts-list-container">
                      {posts.map((post) => (
                        <PostCard
                          key={post.id}
                          post={post}
                          currentUser={currentUser}
                          onLike={handleLikePost}
                          onComment={handleCommentPost}
                          onShare={handleSharePost}
                          onSave={handleSavePost}
                          onDeleteComment={handleDeleteComment}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center text-neutral-400 bg-white rounded-2xl border border-neutral-100 max-w-lg mx-auto p-6">
                      <div className="p-3 bg-neutral-50 rounded-full border border-neutral-150 mb-3">
                        <User className="w-6 h-6 text-neutral-300" />
                      </div>
                      <p className="text-sm font-bold text-neutral-500">Beranda masih kosong</p>
                      <p className="text-xs text-neutral-400 max-w-[200px] mt-0.5 mb-4">
                        Tambahkan foto kiriman pertama Anda agar beranda terlihat menawan!
                      </p>
                      <button
                        onClick={() => setIsCreatePostOpen(true)}
                        className="px-5 py-2.5 bg-neutral-950 text-white rounded-xl text-xs font-bold shadow-md hover:bg-neutral-800 transition-colors"
                      >
                        Mulai Posting Foto
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'explore' && (
                <ExploreTab
                  posts={posts}
                  onLike={handleLikePost}
                />
              )}

              {activeTab === 'notifications' && (
                <NotificationsPanel
                  notifications={notifications}
                  onMarkAllAsRead={handleMarkAllAsRead}
                  onClearAll={handleClearNotifications}
                  onToggleRead={handleToggleRead}
                  onDeleteNotification={handleDeleteNotification}
                  onSimulateNotification={handleSimulateNotification}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileTab
                  currentUser={currentUser}
                  posts={posts}
                  onUpdateProfile={handleUpdateProfile}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Interactive modals */}
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        onSubmitPost={handleCreatePost}
      />

      <StoryCreateModal
        isOpen={isCreateStoryOpen}
        onClose={() => setIsCreateStoryOpen(false)}
        onSubmitStory={handleCreateStory}
      />

      {activeStoryIdx !== null && (
        <StoryViewerModal
          stories={stories}
          initialIndex={activeStoryIdx}
          isOpen={activeStoryIdx !== null}
          onClose={() => setActiveStoryIdx(null)}
          onViewStory={handleViewStory}
        />
      )}
    </div>
  );
}
