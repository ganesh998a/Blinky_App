import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("blinky-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("blinky-theme", theme);
    set({ theme });
  }
}))