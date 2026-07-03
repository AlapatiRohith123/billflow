import { create } from "zustand";

type UiState = {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  sidebarOpen: false,
}));
