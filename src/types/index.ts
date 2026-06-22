export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  location: string | null;
  created_at: string;
  name?: string | null;
  avatar?: string | null;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor';
  status: 'available' | 'pending' | 'sold';
  images: string[];
  location: string | null;
  seller_id: string;
  seller?: Profile;
  likes_count: number;
  comments_count: number;
  liked_by_user: boolean;
  saved_by_user: boolean;
  created_at: string;
  isLiked?: boolean;
  likesCount?: number;
  commentsCount?: number;
}

export type Category =
  | 'electronics' | 'furniture' | 'clothing'
  | 'books' | 'sports' | 'art' | 'other';

export interface Comment {
  id: string;
  item_id: string;
  user_id: string;
  user?: Profile;
  text: string;
  created_at: string;
  createdAt?: string;
}

export interface Conversation {
  id: string;
  participant_ids: string[];
  participant?: Profile;
  last_message: string | null;
  last_message_at: string | null;
  unread_count: number;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  text: string;
  image_url?: string;
  created_at: string;
  read_at: string | null;
}

export interface ItemFilters {
  category?: Category;
  sort?: 'newest' | 'price_low' | 'price_high' | 'popular';
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  cursor?: string;
  limit?: number;
}

export interface SellFormData {
  title: string;
  description: string;
  price: number;
  category: Category;
  condition: Item['condition'];
  images: string[];
  location: string;
}
