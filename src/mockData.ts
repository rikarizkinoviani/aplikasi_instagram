import { User, Post, Story, AppNotification } from './types';

export const CURRENT_USER: User = {
  id: 'current_user',
  username: 'reisyamtr',
  fullName: 'Reisya Amelia',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
};

export const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    username: 'alex_peterson',
    fullName: 'Alex Peterson',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    isFollowing: true,
  },
  {
    id: 'user_2',
    username: 'jess_vancamp',
    fullName: 'Jessica Van Camp',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    isFollowing: true,
  },
  {
    id: 'user_3',
    username: 'david_koffee',
    fullName: 'David Koffee',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    isFollowing: false,
  },
  {
    id: 'user_4',
    username: 'clara_adventures',
    fullName: 'Clara Oswald',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    isFollowing: true,
  },
  {
    id: 'user_5',
    username: ' culinary_wanderer',
    fullName: 'Marco Pierre',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    isFollowing: false,
  },
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_1',
    user: MOCK_USERS[1], // Jessica
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    caption: 'Keindahan pantai di sore hari ini bener-bener menenangkan pikiran 🌊🌅 Siapa yang mau ikut ke sini minggu depan?',
    likesCount: 142,
    location: 'Pantai Kuta, Bali',
    createdAt: '2 jam yang lalu',
    isLiked: false,
    isSaved: false,
    comments: [
      {
        id: 'c_1',
        userId: 'user_1',
        username: 'alex_peterson',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
        text: 'Waaah cakep banget Jess! Mau dong ikutan, kabari ya!',
        createdAt: '1 jam yang lalu',
      },
      {
        id: 'c_2',
        userId: 'user_3',
        username: 'david_koffee',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        text: 'Sore yang sempurna sih ini, Bali emang gak ada duanya.',
        createdAt: '45 menit yang lalu',
      }
    ],
    sharesCount: 12,
  },
  {
    id: 'post_2',
    user: MOCK_USERS[0], // Alex
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80',
    caption: 'Kopi hangat + codeline rapi = kombinasi terbaik pagi ini. Selamat beraktivitas dari workspace ternyaman ☕️💻✨',
    likesCount: 88,
    location: 'Koffee & Co., Jakarta',
    createdAt: '4 jam yang lalu',
    isLiked: true,
    isSaved: true,
    comments: [
      {
        id: 'c_3',
        userId: 'user_4',
        username: 'clara_adventures',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
        text: 'Lagi ngerjain project apa nih bro? Semangat!',
        createdAt: '3 jam yang lalu',
      }
    ],
    sharesCount: 5,
  },
  {
    id: 'post_3',
    user: MOCK_USERS[3], // Clara
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
    caption: 'Menaklukkan puncak gunung ini butuh perjuangan berat, tapi pemandangan di atas membayar semuanya secara lunas! 🏔️🎒🙌🏼',
    likesCount: 312,
    location: 'Gunung Rinjani, Lombok',
    createdAt: '1 hari yang lalu',
    isLiked: false,
    isSaved: false,
    comments: [
      {
        id: 'c_4',
        userId: 'user_2',
        username: 'jess_vancamp',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        text: 'Definisi keindahan di atas awan! Keren bangeett Clara! 😍',
        createdAt: '18 jam yang lalu',
      },
      {
        id: 'c_5',
        userId: 'user_1',
        username: 'alex_peterson',
        avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
        text: 'Ngeri perjuangannya! Treknya licin ga kemarin?',
        createdAt: '17 jam yang lalu',
      }
    ],
    sharesCount: 42,
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story_current',
    user: CURRENT_USER,
    mediaType: 'text',
    backgroundColor: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    textContent: 'Halo semua! Selamat datang di profil baruku 👋🏼 Selamat berbagi cerita hari ini!',
    createdAt: '10 menit yang lalu',
    isViewed: false,
  },
  {
    id: 'story_1',
    user: MOCK_USERS[0], // Alex
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80', // Salad
    createdAt: '1 jam yang lalu',
    isViewed: false,
  },
  {
    id: 'story_2',
    user: MOCK_USERS[1], // Jessica
    mediaType: 'text',
    backgroundColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    textContent: 'Ada rekomendasi kafe estetik buat WFC di daerah Bandung Selatan gak? Plis infonya ya guys! 👇🏼',
    createdAt: '2 jam yang lalu',
    isViewed: false,
  },
  {
    id: 'story_3',
    user: MOCK_USERS[3], // Clara
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80', // Skyscrapers
    createdAt: '3 jam yang lalu',
    isViewed: true,
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    type: 'like',
    user: MOCK_USERS[0], // Alex
    post: {
      id: 'post_your_1', // Simulated dynamic post
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&auto=format&fit=crop&q=80',
    },
    text: 'menyukai foto Anda.',
    createdAt: '5 menit yang lalu',
    isRead: false,
  },
  {
    id: 'notif_2',
    type: 'comment',
    user: MOCK_USERS[1], // Jessica
    post: {
      id: 'post_your_1',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&auto=format&fit=crop&q=80',
    },
    text: 'mengomentari: "Desain UI-nya juara banget! Boleh bagi inspirasi layoutnya ka?"',
    createdAt: '20 menit yang lalu',
    isRead: false,
  },
  {
    id: 'notif_3',
    type: 'share',
    user: MOCK_USERS[3], // Clara
    post: {
      id: 'post_your_1',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=150&auto=format&fit=crop&q=80',
    },
    text: 'membagikan kiriman Anda ke grup kerjanya.',
    createdAt: '1 jam yang lalu',
    isRead: true,
  },
  {
    id: 'notif_4',
    type: 'follow',
    user: MOCK_USERS[2], // David
    text: 'mulai mengikuti Anda.',
    createdAt: '2 hari yang lalu',
    isRead: true,
  }
];

// Beautiful background presets for text-based stories
export const GRADIENTS = [
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', // Pinkish orange
  'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)', // Lavender teal
  'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', // Warm sunset
  'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', // Clear sky
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', // Electric blue
  'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', // Deep galaxy
  'linear-gradient(135deg, #111111 0%, #333333 100%)', // Dark slate
];
