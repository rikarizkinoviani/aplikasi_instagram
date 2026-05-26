import React, { useState, useRef } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MapPin, Smile, MoreHorizontal, Check, Trash2 } from 'lucide-react';
import { Post, Comment, User } from '../types';
import ShareModal from './ShareModal';
import { motion, AnimatePresence } from 'motion/react';

interface PostCardProps {
  key?: string;
  post: Post;
  currentUser: User;
  onLike: (postId: string) => void;
  onComment: (postId: string, commentText: string) => void;
  onShare: (postId: string, shareType: string, targetFriend?: string) => void;
  onSave?: (postId: string) => void;
  onDeleteComment?: (postId: string, commentId: string) => void;
}

export default function PostCard({
  post,
  currentUser,
  onLike,
  onComment,
  onShare,
  onSave,
  onDeleteComment,
}: PostCardProps) {
  const [commentText, setCommentText] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lastTapRef = useRef<number>(0);

  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (now - lastTapRef.current < DOUBLE_PRESS_DELAY) {
      if (!post.isLiked) {
        onLike(post.id);
      }
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 800);
    }
    lastTapRef.current = now;
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    onComment(post.id, commentText.trim());
    setCommentText('');
    setShowAllComments(true); // Auto expand to see your comment
  };

  const handleShareSuccess = (shareType: string, target?: string) => {
    onShare(post.id, shareType, target);
    
    // Show premium alert toast
    if (shareType === 'Salin Tautan') {
      showToast('Tautan disalin ke papan klip! 📋');
    } else if (shareType === 'Kirim Teman' && target) {
      showToast(`Postingan dikirim ke @${target}! 🚀`);
    } else {
      showToast(`Berhasil dibagikan ke ${shareType}! ✨`);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const visibleComments = showAllComments
    ? post.comments
    : post.comments.slice(-2); // Show only last 2 comments by default

  return (
    <article className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:shadow-sm transition-shadow duration-300 mb-8 max-w-lg mx-auto relative group" id={`post-${post.id}`}>
      
      {/* Toast Alert Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-[#262626] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header section (Author) */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-gray-200 p-[1px]">
            <img
              src={post.user.avatar}
              alt={post.user.username}
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-bold text-[#262626] hover:underline cursor-pointer">
                {post.user.username}
              </span>
              {post.user.id === 'user_2' && ( // Give Jessica a black badge
                <span className="w-3.5 h-3.5 bg-[#262626] rounded-full flex items-center justify-center text-[8px] text-white font-bold" title="Verified">✓</span>
              )}
            </div>
            {post.location && (
              <span className="text-[10px] text-gray-400 font-medium flex items-center gap-0.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-500 inline" /> {post.location}
              </span>
            )}
          </div>
        </div>

        <button className="text-gray-400 hover:text-black p-1 rounded-full hover:bg-gray-50 transition-colors cursor-pointer">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Area with Double-Tap */}
      <div
        className="relative aspect-square w-full bg-neutral-100 overflow-hidden cursor-pointer select-none"
        onClick={handleDoubleTap}
        id={`post-image-container-${post.id}`}
      >
        <img
          src={post.imageUrl}
          alt="Post content"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.01]"
          referrerPolicy="no-referrer"
        />

        {/* Double-tap pop-up heart overlay */}
        <AnimatePresence>
          {showHeartAnimation && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 0.9, 1], opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="absolute inset-0 m-auto flex items-center justify-center pointer-events-none z-10"
            >
              <div className="bg-white/15 backdrop-blur-md p-6 rounded-full shadow-2xl ring-4 ring-white/25">
                <Heart className="w-16 h-16 text-red-500 fill-red-500 drop-shadow-lg" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons footer */}
      <div className="px-4 pt-3.5 pb-2">
        <div className="flex items-center justify-between pb-3">
          <div className="flex items-center gap-4">
            {/* Like */}
            <button
              onClick={() => onLike(post.id)}
              className="group/btn text-[#262626] transition-colors focus:outline-none cursor-pointer"
              id={`like-btn-${post.id}`}
            >
              <Heart
                className={`w-5.5 h-5.5 transition-all duration-150 group-hover/btn:scale-105 active:scale-95 ${
                  post.isLiked
                    ? 'text-red-500 fill-red-500'
                    : 'text-[#262626] hover:text-red-500'
                }`}
              />
            </button>

            {/* Comment */}
            <button
              onClick={() => {
                const commentInput = document.getElementById(`comment-input-${post.id}`);
                if (commentInput) commentInput.focus();
              }}
              className="group/btn text-[#262626] hover:text-black transition-colors focus:outline-none cursor-pointer"
              id={`focus-comment-btn-${post.id}`}
            >
              <MessageCircle className="w-5.5 h-5.5 transition-transform duration-150 group-hover/btn:scale-105" />
            </button>

            {/* Share */}
            <button
              onClick={() => setIsShareOpen(true)}
              className="group/btn text-[#262626] hover:text-[#262626]/80 transition-colors focus:outline-none cursor-pointer"
              id={`share-modal-btn-${post.id}`}
            >
              <Send className="w-5.5 h-5.5 transition-transform duration-150 group-hover/btn:scale-105" />
            </button>
          </div>

          {/* Bookmarks / Save */}
          {onSave && (
            <button
              onClick={() => {
                onSave(post.id);
                showToast(post.isSaved ? 'Dihapus dari koleksi simpanan' : 'Disimpan ke koleksi pribadi');
              }}
              className="group/btn text-[#262626] hover:text-[#262626]/80 transition-colors focus:outline-none cursor-pointer"
              id={`save-post-btn-${post.id}`}
            >
              <Bookmark
                className={`w-5.5 h-5.5 transition-all duration-150 group-hover/btn:scale-105 ${
                  post.isSaved
                    ? 'text-[#262626] fill-[#262626]'
                    : 'text-[#262626]'
                }`}
              />
            </button>
          )}
        </div>

        {/* Likes Count */}
        <p className="text-xs font-bold text-[#262626] tracking-tight select-none mb-1 cursor-pointer hover:opacity-80">
          {post.likesCount.toLocaleString('id-ID')} suka
        </p>

        {/* Caption */}
        <p className="text-xs text-[#262626]/90 leading-relaxed mb-2">
          <span className="font-bold text-[#262626] mr-2 hover:underline cursor-pointer">
            {post.user.username}
          </span>
          {post.caption}
        </p>

        {/* Comments count toggler label */}
        {post.comments.length > 2 && (
          <button
            onClick={() => setShowAllComments(!showAllComments)}
            className="text-[11px] font-semibold text-gray-400 hover:text-gray-600 cursor-pointer block mb-2 cursor-pointer"
            id={`comments-toggle-${post.id}`}
          >
            {showAllComments
              ? 'Sembunyikan komentar lama'
              : `Lihat semua ${post.comments.length} komentar`}
          </button>
        )}

        {/* Comments list */}
        {visibleComments.length > 0 && (
          <ul className="space-y-1 mb-3 max-h-[220px] overflow-y-auto pr-1">
            {visibleComments.map((comment) => (
              <li key={comment.id} className="text-xs group/comment flex items-start justify-between gap-2.5">
                <p className="text-[#262626]/90 leading-relaxed flex-1">
                  <span className="font-semibold text-[#262626] mr-2 hover:underline cursor-pointer select-none">
                    {comment.username}
                  </span>
                  {comment.text}
                </p>
                
                {/* Delete Comment */}
                {(comment.userId === currentUser.id || comment.username === currentUser.username) && onDeleteComment && (
                  <button
                    onClick={() => onDeleteComment(post.id, comment.id)}
                    className="opacity-0 group-hover/comment:opacity-100 text-gray-300 hover:text-red-500 p-0.5 rounded transition-all cursor-pointer"
                    title="Hapus komentar"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Post age */}
        <span className="text-[9px] text-gray-400 font-bold tracking-wider uppercase block pb-3 border-b border-gray-100">
          {post.createdAt}
        </span>
      </div>

      {/* Quick comment input */}
      <form onSubmit={handleCommentSubmit} className="flex items-center px-4.5 py-3 bg-gray-50/50">
        <Smile className="w-5 h-5 text-gray-400 mr-3 shrink-0 hover:text-neutral-600 transition-colors cursor-pointer" />
        <input
          id={`comment-input-${post.id}`}
          type="text"
          placeholder="Tambahkan komentar..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="flex-1 bg-transparent text-xs text-[#262626] placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!commentText.trim()}
          className={`text-xs font-semibold transition-colors duration-200 cursor-pointer ${
            commentText.trim()
              ? 'text-[#262626] hover:text-black font-extrabold'
              : 'text-gray-300 cursor-not-allowed'
          }`}
          id={`comment-submit-btn-${post.id}`}
        >
          Kirim
        </button>
      </form>

      {/* Attached Share Modal */}
      <ShareModal
        post={post}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onShareSuccess={handleShareSuccess}
      />
    </article>
  );
}
