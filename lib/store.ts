import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email: string;
  credits: number;
  plan: 'basic' | 'professional' | 'enterprise';
}

interface AppState {
  user: User | null;
  locale: string;
  setUser: (user: User | null) => void;
  setLocale: (locale: string) => void;
  updateCredits: (credits: number) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  locale: 'es',
  setUser: (user) => set({ user }),
  setLocale: (locale) => set({ locale }),
  updateCredits: (credits) => set((state) => ({
    user: state.user ? { ...state.user, credits } : null
  })),
}));