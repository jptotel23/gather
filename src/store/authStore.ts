import { create } from 'zustand';
import { supabase, isSupabaseConfigured } from '@/utils/supabase';
import type { Profile } from '@/types';

interface AuthState {
  session: any | null;
  profile: Profile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string) => Promise<void>;
  signInWithOAuth: (provider: 'google' | 'apple') => Promise<void>;
  signOut: () => Promise<void>;
  setSession: (session: any) => void;
  setProfile: (profile: Profile | null) => void;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  profile: null,
  isLoading: true,
  isAuthenticated: false,

  initialize: async () => {
    if (!supabase) { set({ isLoading: false }); return; }
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        set({ session, profile: profile as Profile, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      set({ isLoading: false });
    }
  },

  signIn: async (email: string) => {
    if (!supabase) throw new Error('Supabase not configured. Add your project URL in .env');
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (error) throw error;
  },

  signInWithOAuth: async (provider: 'google' | 'apple') => {
    if (!supabase) throw new Error('Supabase not configured. Add your project URL in .env');
    const { error } = await supabase.auth.signInWithOAuth({ provider });
    if (error) throw error;
  },

  signOut: async () => {
    if (supabase) await supabase.auth.signOut();
    set({ session: null, profile: null, isAuthenticated: false });
  },

  setSession: (session) => set({ session, isAuthenticated: !!session }),
  setProfile: (profile) => set({ profile }),
}));
