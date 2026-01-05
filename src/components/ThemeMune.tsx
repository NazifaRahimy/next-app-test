
"use client";
/**
 * ThemeMenue Component
 * --------------------
 * Global theme toggle (day / night)
 * State management handled with Zustand store
 * Store location: /store/theme.ts
 */

import { useEffect } from "react";
import { IoMdSunny } from "react-icons/io";
import { MdNightlight } from "react-icons/md";
import { useThemeStore } from "@/store/theme";

const ThemeMenue = () => {
  const { theme, setTheme, initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  const toggleTheme = () => {
    setTheme(theme === "day" ? "night" : "day");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="p-2 rounded-full bg-gray-100 dark:bg-[#282828]
                 text-xl transition-all duration-300
                 hover:scale-105"
    >
      {theme === "day" ? (
        <MdNightlight className="text-slate-700" />
      ) : (
        <IoMdSunny className="text-gray-100" />
      )}
    </button>
  );
};

export default ThemeMenue;
