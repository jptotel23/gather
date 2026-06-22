-- Gather — Supabase Schema
-- Copy-paste this into Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql/new)

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique,
  full_name text,
  avatar_url text,
  bio text,
  location text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on profiles for select using (true);
create policy "Users can insert their own profile"
  on profiles for insert with check (auth.uid() = id);
create policy "Users can update their own profile"
  on profiles for update using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'avatar_url');
  return new;
end;
$$;
create or replace trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Items
create table if not exists public.items (
  id uuid default gen_random_uuid() primary key,
  seller_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  description text not null,
  price numeric(10,2) not null check (price > 0),
  condition text not null check (condition in ('new', 'like_new', 'good', 'fair', 'poor')),
  category text not null,
  location text,
  images text[] default '{}',
  status text default 'active' check (status in ('active', 'sold', 'reserved', 'deleted')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.items enable row level security;

create policy "Items are viewable by everyone"
  on items for select using (status <> 'deleted');
create policy "Users can create their own items"
  on items for insert with check (auth.uid() = seller_id);
create policy "Users can update their own items"
  on items for update using (auth.uid() = seller_id);

-- 3. Likes
create table if not exists public.likes (
  user_id uuid references public.profiles(id) on delete cascade,
  item_id uuid references public.items(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, item_id)
);
alter table public.likes enable row level security;

create policy "Likes are viewable by everyone" on likes for select using (true);
create policy "Users can like/unlike" on likes for insert with check (auth.uid() = user_id);
create policy "Users can unlike" on likes for delete using (auth.uid() = user_id);

-- 4. Saved items
create table if not exists public.saved_items (
  user_id uuid references public.profiles(id) on delete cascade,
  item_id uuid references public.items(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, item_id)
);
alter table public.saved_items enable row level security;

create policy "Saved items private" on saved_items for select using (auth.uid() = user_id);
create policy "Users can save" on saved_items for insert with check (auth.uid() = user_id);
create policy "Users can unsave" on saved_items for delete using (auth.uid() = user_id);

-- 5. Comments
create table if not exists public.comments (
  id uuid default gen_random_uuid() primary key,
  item_id uuid references public.items(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);
alter table public.comments enable row level security;

create policy "Comments viewable by everyone" on comments for select using (true);
create policy "Authenticated users can comment" on comments for insert with check (auth.uid() = user_id);
create policy "Users can delete own comments" on comments for delete using (auth.uid() = user_id);

-- 6. Conversations
create table if not exists public.conversations (
  id uuid default gen_random_uuid() primary key,
  participant_ids uuid[] not null,
  item_id uuid references public.items(id),
  last_message text,
  last_message_at timestamptz,
  created_at timestamptz default now()
);
alter table public.conversations enable row level security;

create policy "Participants can view conversations"
  on conversations for select using (auth.uid() = any(participant_ids));
create policy "Participants can create conversations"
  on conversations for insert with check (auth.uid() = any(participant_ids));

-- 7. Messages
create table if not exists public.messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references public.conversations(id) on delete cascade not null,
  sender_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);
alter table public.messages enable row level security;

create policy "Participants can view messages"
  on messages for select using (
    exists (select 1 from public.conversations c where c.id = messages.conversation_id and auth.uid() = any(c.participant_ids))
  );
create policy "Participants can send messages"
  on messages for insert with check (
    auth.uid() = sender_id and
    exists (select 1 from public.conversations c where c.id = messages.conversation_id and auth.uid() = any(c.participant_ids))
  );

-- Indexes
create index if not exists idx_items_seller on public.items(seller_id);
create index if not exists idx_items_category on public.items(category);
create index if not exists idx_items_created on public.items(created_at desc);
create index if not exists idx_items_status on public.items(status);
create index if not exists idx_likes_item on public.likes(item_id);
create index if not exists idx_comments_item on public.comments(item_id);
create index if not exists idx_messages_conv on public.messages(conversation_id);
create index if not exists idx_conv_participants on public.conversations using gin(participant_ids);
