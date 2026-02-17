import { create } from "zustand";

export type ViewMode = "free" | "focus";
export type PanelType = "about" | "3d-reconstruction" | "software" | "robotics" | "finance" | "sport" | null;

interface StoreState {
  // View mode
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;

  // Active panel
  activePanel: PanelType;
  setActivePanel: (panel: PanelType) => void;

  // Loading state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // Player control
  enablePlayerControl: boolean;
  setEnablePlayerControl: (enable: boolean) => void;
}

export const useStore = create<StoreState>((set) => ({
  mode: "free",
  setMode: (mode) => set({ mode }),

  activePanel: null,
  setActivePanel: (panel) => set({ activePanel: panel }),

  isLoading: true,
  setIsLoading: (loading) => set({ isLoading: loading }),

  enablePlayerControl: true,
  setEnablePlayerControl: (enable) => set({ enablePlayerControl: enable }),
}));
