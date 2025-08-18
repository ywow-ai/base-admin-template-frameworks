import { create } from "zustand";

export type AuthState = {
  id: number;
  name: string;
  email: string;
  unit_id?: number | null;
  role_id?: number | null;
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
