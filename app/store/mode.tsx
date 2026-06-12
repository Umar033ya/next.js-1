import { create } from "zustand";

interface ModeState {
  darkMode: boolean;
  hydrate: () => void;
  setDarkMode: () => void;
  setLightMode: () => void;
}

const useModeStore = create<ModeState>((set) => ({
  darkMode: false,

  hydrate: () => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("darkMode");
    set({ darkMode: saved === "true" });
  },

  setDarkMode: () => {
    localStorage.setItem("darkMode", "true");
    set({ darkMode: true });
  },

  setLightMode: () => {
    localStorage.setItem("darkMode", "false");
    set({ darkMode: false });
  },
}));

export default useModeStore;