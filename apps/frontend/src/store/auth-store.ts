"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  accessToken?: string;
  refreshToken?: string;
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void;
  clear: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      clear: () => set({ accessToken: undefined, refreshToken: undefined }),
      setTokens: (tokens) => set(tokens),
    }),
    {
      name: "billflow-auth",
    },
  ),
);
