"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme, theme, resolvedTheme } = useTheme();
  
  // Mounted state to avoid hydration mismatch
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  if (!mounted) {
    return (
      <button className="fixed top-4 right-4 p-2 rounded-full bg-black/5 dark:bg-white/10 text-foreground transition-all z-50 hover:bg-black/10 dark:hover:bg-white/20 border border-black/10 dark:border-white/10 flex items-center justify-center">
         <div className="h-5 w-5 opacity-0"></div>
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
      className="fixed top-4 right-4 p-2 rounded-full bg-black/5 dark:bg-white/10 text-foreground transition-all z-50 hover:bg-black/10 dark:hover:bg-white/20 border border-black/10 dark:border-white/10 flex items-center justify-center overflow-hidden"
      aria-label="Toggle theme"
    >
      <div className="relative h-5 w-5">
        <Sun className="absolute inset-0 h-5 w-5 rotate-0 scale-100 transition-transform duration-300 dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute inset-0 h-5 w-5 rotate-90 scale-0 transition-transform duration-300 dark:rotate-0 dark:scale-100" />
      </div>
      <span className="sr-only">Toggle theme</span>
    </button>
  );
}
