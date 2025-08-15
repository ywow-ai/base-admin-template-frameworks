import { create } from "zustand";

type AuthState = {
  id: number;
  username: string;
  name: string;
  email: string;
  role: string;
  avatar?: string | null;
  created_at: string;
  updated_at: string;
};

type AuthStore = {
  authData: AuthState | null;
  setAuthData: (data: AuthState) => void;
  clearAuthData: () => void;
};

export const authStore = create<AuthStore>((set) => ({
  authData: null,
  setAuthData: (data) => set(() => ({ authData: data })),
  clearAuthData: () => set(() => ({ authData: null })),
}));
