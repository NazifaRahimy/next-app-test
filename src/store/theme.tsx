import { create } from "zustand";

type Theme = "day" | "night";

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  initTheme: () => void;
}

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: "day",

  setTheme: (theme) => {
    localStorage.setItem("theme", theme);

    if (theme === "night") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    set({ theme });
  },

  initTheme: () => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;

    if (savedTheme === "night") {
      document.documentElement.classList.add("dark");
      set({ theme: "night" });
    } else {
      document.documentElement.classList.remove("dark");
      set({ theme: "day" });
    }
  },
}));
