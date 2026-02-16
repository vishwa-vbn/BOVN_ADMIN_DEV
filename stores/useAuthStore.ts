// stores/useAuthStore.ts
import { create } from 'zustand';

type User = {
  id: string;
  email: string;
  name: string;
  role: string;
  isActive: boolean;
};

type AuthState = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}));