export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: number;
  track: number; // For bullet chat positioning
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'Digital Art' | 'Photography' | 'Abstract' | 'Illustration';
  author: User;
  likes: number;
  location?: string;
  comments: Comment[];
}
