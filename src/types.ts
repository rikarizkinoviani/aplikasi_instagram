export interface User {
  id: string;
  username: string;
  fullName: string;
  avatar: string;
  isFollowing?: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  text: string;
  createdAt: string;
  likesCount?: number;
}

export interface Post {
  id: string;
  user: User;
  imageUrl: string;
  caption: string;
  likesCount: number;
  comments: Comment[];
  sharesCount: number;
  createdAt: string;
  location?: string;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface Story {
  id: string;
  user: User;
  mediaUrl?: string;
  mediaType: 'image' | 'text';
  backgroundColor?: string;
  textContent?: string;
  createdAt: string;
  isViewed?: boolean;
}

export interface AppNotification {
  id: string;
  type: 'like' | 'comment' | 'share' | 'follow';
  user: User; // The user who triggered the notification
  post?: {
    id: string;
    imageUrl: string;
  };
  text: string;
  createdAt: string;
  isRead: boolean;
}
