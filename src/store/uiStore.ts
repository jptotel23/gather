import { create } from 'zustand';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface UIState {
  isSellModalOpen: boolean;
  isSearchFocused: boolean;
  toasts: Toast[];
  activeBottomSheet: string | null;
  setSellModalOpen: (open: boolean) => void;
  setSearchFocused: (focused: boolean) => void;
  showToast: (message: string, type?: Toast['type']) => void;
  dismissToast: (id: string) => void;
  setActiveBottomSheet: (id: string | null) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  isSellModalOpen: false,
  isSearchFocused: false,
  toasts: [],
  activeBottomSheet: null,

  setSellModalOpen: (open) => set({ isSellModalOpen: open }),
  setSearchFocused: (focused) => set({ isSearchFocused: focused }),

  showToast: (message, type = 'info') => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => get().dismissToast(id), 3000);
  },

  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  setActiveBottomSheet: (id) => set({ activeBottomSheet: id }),
}));
