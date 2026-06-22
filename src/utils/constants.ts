export const COLORS = {
  primary: '#7C3AED',
  primaryLight: '#A855F7',
  primaryDark: '#6D28D9',
  success: '#10B981',
  warning: '#F59E0B',
  destructive: '#EF4444',
};

export const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'grid' },
  { id: 'electronics', label: 'Electronics', icon: 'smartphone' },
  { id: 'furniture', label: 'Furniture', icon: 'sofa' },
  { id: 'clothing', label: 'Clothing', icon: 'shirt' },
  { id: 'books', label: 'Books', icon: 'book' },
  { id: 'sports', label: 'Sports', icon: 'trophy' },
  { id: 'art', label: 'Art', icon: 'palette' },
  { id: 'other', label: 'Other', icon: 'more-horizontal' },
] as const;

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Liked' },
] as const;

export const CONDITIONS = [
  { value: 'new', label: 'New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
  { value: 'poor', label: 'Poor' },
] as const;
