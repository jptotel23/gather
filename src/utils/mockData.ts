import type { Item, Profile, Comment, Conversation, Message, ItemFilters } from '@/types';

// ── Profiles ──
const profiles: Profile[] = [
  { id: 'user_1', username: 'alex_chen', full_name: 'Alex Chen', avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200', bio: 'Selling stuff I no longer need.', location: 'San Francisco, CA', created_at: '2025-01-15T08:00:00Z' },
  { id: 'user_2', username: 'maria_g', full_name: 'Maria Garcia', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', bio: 'Vintage lover & collector.', location: 'Austin, TX', created_at: '2025-02-20T10:00:00Z' },
  { id: 'user_3', username: 'jordan_t', full_name: 'Jordan Taylor', avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', bio: 'Designer. Always decluttering.', location: 'Brooklyn, NY', created_at: '2025-03-10T14:00:00Z' },
  { id: 'current_user', username: 'you', full_name: 'You', avatar_url: null, bio: null, location: null, created_at: '2025-06-01T00:00:00Z' },
];

const currentUserId = 'current_user';

// ── Images ──
const images = {
  polaroid: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
  desk: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400',
  speakers: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400',
  blanket: 'https://images.unsplash.com/photo-1602868463490-b76a57c0ea91?w=400',
  bag: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400',
  bike: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94aa4?w=400',
  mugs: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
  painting: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400',
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  shoes: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  watch: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  chair: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400',
};

// ── Items ──
let items: Item[] = [
  { id: 'item_1', title: 'Vintage Polaroid Camera', description: 'Works perfectly. Comes with 3 packs of film. Great condition for its age.', price: 85, category: 'electronics', condition: 'good', status: 'available', images: [images.polaroid], location: 'San Francisco, CA', seller_id: 'user_1', likes_count: 24, comments_count: 3, liked_by_user: false, saved_by_user: true, created_at: '2025-06-20T10:00:00Z' },
  { id: 'item_2', title: 'Minimalist Desk', description: 'Solid oak desk, 60x30 inches. Some minor scratches on the surface.', price: 220, category: 'furniture', condition: 'good', status: 'available', images: [images.desk], location: 'Austin, TX', seller_id: 'user_2', likes_count: 15, comments_count: 1, liked_by_user: true, saved_by_user: false, created_at: '2025-06-19T14:30:00Z' },
  { id: 'item_3', title: 'Studio Monitor Speakers', description: 'Pair of KRK Rokit 5 Gen 4. Used for 6 months, upgrading to larger ones.', price: 300, category: 'electronics', condition: 'like_new', status: 'available', images: [images.speakers], location: 'Brooklyn, NY', seller_id: 'user_3', likes_count: 42, comments_count: 5, liked_by_user: false, saved_by_user: false, created_at: '2025-06-18T09:15:00Z' },
  { id: 'item_4', title: 'Chunky Knit Blanket', description: 'Handmade chunky knit blanket. Beige cream color, 50x70 inches.', price: 65, category: 'other', condition: 'new', status: 'available', images: [images.blanket], location: 'San Francisco, CA', seller_id: 'user_1', likes_count: 31, comments_count: 2, liked_by_user: true, saved_by_user: true, created_at: '2025-06-17T16:45:00Z' },
  { id: 'item_5', title: 'Leather Messenger Bag', description: 'Full-grain leather, aged beautifully. Fits a 15" laptop.', price: 150, category: 'clothing', condition: 'good', status: 'available', images: [images.bag], location: 'Austin, TX', seller_id: 'user_2', likes_count: 18, comments_count: 0, liked_by_user: false, saved_by_user: false, created_at: '2025-06-16T11:20:00Z' },
  { id: 'item_6', title: 'Road Bike - 54cm', description: 'Carbon frame, Shimano 105 groupset. Recently tuned up. Great starter road bike.', price: 950, category: 'sports', condition: 'good', status: 'available', images: [images.bike], location: 'Brooklyn, NY', seller_id: 'user_3', likes_count: 56, comments_count: 7, liked_by_user: false, saved_by_user: false, created_at: '2025-06-15T08:00:00Z' },
  { id: 'item_7', title: 'Set of Handmade Ceramic Mugs', description: 'Set of 4 handmade stoneware mugs. Dishwasher and microwave safe.', price: 45, category: 'other', condition: 'new', status: 'available', images: [images.mugs], location: 'San Francisco, CA', seller_id: 'user_1', likes_count: 12, comments_count: 1, liked_by_user: false, saved_by_user: false, created_at: '2025-06-14T13:30:00Z' },
  { id: 'item_8', title: 'Abstract Oil Painting', description: 'Original 24x36 oil on canvas. Signed by artist.', price: 400, category: 'art', condition: 'new', status: 'available', images: [images.painting], location: 'Austin, TX', seller_id: 'user_2', likes_count: 38, comments_count: 4, liked_by_user: true, saved_by_user: true, created_at: '2025-06-13T15:10:00Z' },
  { id: 'item_9', title: 'Sony WH-1000XM5', description: 'Best noise cancelling headphones. Less than a year old, barely used.', price: 280, category: 'electronics', condition: 'like_new', status: 'available', images: [images.headphones], location: 'Brooklyn, NY', seller_id: 'user_3', likes_count: 47, comments_count: 3, liked_by_user: false, saved_by_user: false, created_at: '2025-06-12T10:45:00Z' },
  { id: 'item_10', title: 'Nike Air Jordan 1 - Size 10', description: 'Worn twice, still in box. Classic Chicago colorway.', price: 200, category: 'clothing', condition: 'like_new', status: 'available', images: [images.shoes], location: 'San Francisco, CA', seller_id: 'user_1', likes_count: 29, comments_count: 2, liked_by_user: false, saved_by_user: false, created_at: '2025-06-11T17:20:00Z' },
  { id: 'item_11', title: 'Apple Watch Series 8', description: '45mm, GPS + Cellular. Comes with charger and extra band.', price: 250, category: 'electronics', condition: 'good', status: 'available', images: [images.watch], location: 'Austin, TX', seller_id: 'user_2', likes_count: 33, comments_count: 6, liked_by_user: true, saved_by_user: false, created_at: '2025-06-10T09:30:00Z' },
  { id: 'item_12', title: 'Eames Style Lounge Chair', description: 'Mid-century inspired lounge chair. Very comfortable, like sitting on a cloud.', price: 350, category: 'furniture', condition: 'fair', status: 'pending', images: [images.chair], location: 'Brooklyn, NY', seller_id: 'user_3', likes_count: 21, comments_count: 1, liked_by_user: false, saved_by_user: true, created_at: '2025-06-09T14:00:00Z' },
];

// ── Comments ──
let comments: Comment[] = [
  { id: 'comment_1', item_id: 'item_1', user_id: 'user_2', text: 'Does it still take actual film?', created_at: '2025-06-20T11:00:00Z' },
  { id: 'comment_2', item_id: 'item_1', user_id: 'user_3', text: 'Love this! Sent you a message.', created_at: '2025-06-20T12:30:00Z' },
  { id: 'comment_3', item_id: 'item_1', user_id: 'user_1', text: 'Yes, works with 600 film!', created_at: '2025-06-20T13:00:00Z' },
  { id: 'comment_4', item_id: 'item_3', user_id: 'user_1', text: 'How loud do these get?', created_at: '2025-06-18T10:00:00Z' },
  { id: 'comment_5', item_id: 'item_3', user_id: 'user_2', text: 'Great for mixing!', created_at: '2025-06-18T14:00:00Z' },
  { id: 'comment_6', item_id: 'item_6', user_id: 'user_1', text: 'What size frame is this?', created_at: '2025-06-15T09:00:00Z' },
  { id: 'comment_7', item_id: 'item_6', user_id: 'user_2', text: 'Would this fit someone 5\'10"?', created_at: '2025-06-15T10:30:00Z' },
  { id: 'comment_8', item_id: 'item_8', user_id: 'user_1', text: 'This is gorgeous!', created_at: '2025-06-13T16:00:00Z' },
  { id: 'comment_9', item_id: 'item_11', user_id: 'user_1', text: 'Battery health?', created_at: '2025-06-10T10:00:00Z' },
  { id: 'comment_10', item_id: 'item_11', user_id: 'user_3', text: 'Still available?', created_at: '2025-06-10T11:15:00Z' },
];

// ── Conversations & Messages ──
const conversations: Conversation[] = [
  { id: 'conv_1', participant_ids: ['current_user', 'user_1'], last_message: 'Sure, I can do $80!', last_message_at: '2025-06-21T09:00:00Z', unread_count: 1 },
  { id: 'conv_2', participant_ids: ['current_user', 'user_3'], last_message: 'When can you pick it up?', last_message_at: '2025-06-19T18:30:00Z', unread_count: 0 },
];

const messages: Record<string, Message[]> = {
  conv_1: [
    { id: 'msg_1', conversation_id: 'conv_1', sender_id: 'user_1', text: 'Hey! Interested in the Polaroid camera?', created_at: '2025-06-20T14:00:00Z', read_at: '2025-06-20T14:05:00Z' },
    { id: 'msg_2', conversation_id: 'conv_1', sender_id: 'current_user', text: 'Yes! Would you take $80?', created_at: '2025-06-21T08:30:00Z', read_at: '2025-06-21T08:30:00Z' },
    { id: 'msg_3', conversation_id: 'conv_1', sender_id: 'user_1', text: 'Sure, I can do $80!', created_at: '2025-06-21T09:00:00Z', read_at: null },
  ],
  conv_2: [
    { id: 'msg_4', conversation_id: 'conv_2', sender_id: 'current_user', text: 'Hi Jordan, is the bike still available?', created_at: '2025-06-18T20:00:00Z', read_at: '2025-06-18T21:00:00Z' },
    { id: 'msg_5', conversation_id: 'conv_2', sender_id: 'user_3', text: 'Yes it is! Interested?', created_at: '2025-06-18T21:00:00Z', read_at: '2025-06-19T10:00:00Z' },
    { id: 'msg_6', conversation_id: 'conv_2', sender_id: 'current_user', text: 'Definitely. When can you pick it up?', created_at: '2025-06-19T10:00:00Z', read_at: '2025-06-19T10:00:00Z' },
    { id: 'msg_7', conversation_id: 'conv_2', sender_id: 'user_3', text: 'When can you pick it up?', created_at: '2025-06-19T18:30:00Z', read_at: null },
  ],
};

// ── Helpers ──
function getProfile(id: string): Profile | undefined {
  return profiles.find(p => p.id === id);
}

function attachSeller(item: Item): Item {
  return { ...item, seller: getProfile(item.seller_id) };
}

function sortItems(list: Item[], sort?: string): Item[] {
  switch (sort) {
    case 'price_low': return [...list].sort((a, b) => a.price - b.price);
    case 'price_high': return [...list].sort((a, b) => b.price - a.price);
    case 'popular': return [...list].sort((a, b) => b.likes_count - a.likes_count);
    default: return [...list].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
}

export function getMockItems(filters?: ItemFilters): { items: Item[]; nextCursor: string | null } {
  let filtered = [...items];

  if (filters?.category) {
    filtered = filtered.filter(i => i.category === filters.category);
  }

  if (filters?.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
  }

  if (filters?.minPrice !== undefined) {
    filtered = filtered.filter(i => i.price >= filters.minPrice!);
  }
  if (filters?.maxPrice !== undefined) {
    filtered = filtered.filter(i => i.price <= filters.maxPrice!);
  }

  filtered = sortItems(filtered, filters?.sort);

  const limit = filters?.limit || 20;
  const cursorIndex = filters?.cursor ? filtered.findIndex(i => i.id === filters.cursor) : -1;
  const start = cursorIndex >= 0 ? cursorIndex + 1 : 0;
  const page = filtered.slice(start, start + limit);

  return {
    items: page.map(attachSeller),
    nextCursor: start + limit < filtered.length ? page[page.length - 1]?.id ?? null : null,
  };
}

export function getMockItem(id: string): Item | undefined {
  const item = items.find(i => i.id === id);
  return item ? attachSeller(item) : undefined;
}

export function getMockProfile(id: string): Profile | undefined {
  return getProfile(id);
}

export function getMockConversations(): Conversation[] {
  return conversations.map(c => ({
    ...c,
    participant: getProfile(c.participant_ids.find(p => p !== currentUserId) || ''),
  }));
}

export function getMockMessages(conversationId: string): Message[] {
  return messages[conversationId] || [];
}

export function toggleLike(itemId: string): boolean {
  const item = items.find(i => i.id === itemId);
  if (!item) return false;
  item.liked_by_user = !item.liked_by_user;
  item.likes_count += item.liked_by_user ? 1 : -1;
  return item.liked_by_user;
}

export function toggleSave(itemId: string): boolean {
  const item = items.find(i => i.id === itemId);
  if (!item) return false;
  item.saved_by_user = !item.saved_by_user;
  return item.saved_by_user;
}

export function addMockComment(itemId: string, text: string): Comment {
  const comment: Comment = {
    id: 'comment_' + Date.now(),
    item_id: itemId,
    user_id: currentUserId,
    text,
    created_at: new Date().toISOString(),
  };
  comments.push(comment);
  const item = items.find(i => i.id === itemId);
  if (item) item.comments_count++;
  return comment;
}

export function addMockMessage(conversationId: string, text: string): Message {
  const msg: Message = {
    id: 'msg_' + Date.now(),
    conversation_id: conversationId,
    sender_id: currentUserId,
    text,
    created_at: new Date().toISOString(),
    read_at: null,
  };
  if (!messages[conversationId]) messages[conversationId] = [];
  messages[conversationId].push(msg);
  const conv = conversations.find(c => c.id === conversationId);
  if (conv) {
    conv.last_message = text;
    conv.last_message_at = msg.created_at;
  }
  return msg;
}
