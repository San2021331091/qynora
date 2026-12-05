import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { api, authBridge } from '../api/client';
import type { User } from '../types';

interface Session {
  token: string;
  user: User;
}

interface AuthState {
  token: string | null;
  user: User | null;
  hydrated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, inviteCode?: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      hydrated: false,
      async login(email, password) {
        const s = await api<Session>('/auth/login', { method: 'POST', body: { email, password } });
        authBridge.setToken(s.token);
        set({ token: s.token, user: s.user });
      },
      async register(name, email, password, inviteCode) {
        const s = await api<Session>('/auth/register', {
          method: 'POST',
          body: { name, email, password, inviteCode: inviteCode || undefined },
        });
        authBridge.setToken(s.token);
        set({ token: s.token, user: s.user });
      },
      async refreshUser() {
        const user = await api<User>('/auth/me');
        set({ user });
      },
      logout() {
        authBridge.setToken(null);
        set({ token: null, user: null });
      },
    }),
    {
      name: 'qynora-auth',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ token: s.token, user: s.user }),
      onRehydrateStorage: () => (state) => {
        authBridge.setToken(state?.token ?? null);
        useAuth.setState({ hydrated: true });
      },
    },
  ),
);

authBridge.onUnauthorized = () => useAuth.getState().logout();
