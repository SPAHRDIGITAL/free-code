import { create } from "zustand";
import type { ProfileType } from "@/content/profiles";

type UiState = {
  activeSection: string;
  filterType: ProfileType;
  openProfileId: string | null;
  setActiveSection: (id: string) => void;
  setFilterType: (t: ProfileType) => void;
  openProfile: (id: string) => void;
  closeProfile: () => void;
};

export const useUiStore = create<UiState>((set) => ({
  activeSection: "start",
  filterType: "person",
  openProfileId: null,
  setActiveSection: (id) => set({ activeSection: id }),
  setFilterType: (t) => set({ filterType: t }),
  openProfile: (id) => set({ openProfileId: id }),
  closeProfile: () => set({ openProfileId: null }),
}));

