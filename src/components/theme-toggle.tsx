"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-[104px] h-[36px] glass-panel rounded-full" />;
  }

  return (
    <div className="flex items-center gap-1 p-1 glass-panel rounded-full overflow-hidden border border-white/10 backdrop-blur-md bg-black/20 dark:bg-white/5">
      <button
        onClick={() => setTheme("light")}
        className={`p-1.5 rounded-full transition-all duration-300 ${
          theme === "light" ? "bg-white/20 text-[var(--color-neon-blue)] neon-glow" : "text-gray-400 hover:text-white hover:bg-white/10"
        }`}
        aria-label="Light Mode"
      >
        <Sun className="h-4 w-4" />
      </button>
      <button
        onClick={() => setTheme("system")}
        className={`p-1.5 rounded-full transition-all duration-300 ${
          theme === "system" ? "bg-white/20 text-[var(--color-neon-blue)] neon-glow" : "text-gray-400 hover:text-white hover:bg-white/10"
        }`}
        aria-label="System Mode"
      >
        <Monitor className="h-4 w-4" />
      </button>
      <button
        onClick={() => setTheme("dark")}
        className={`p-1.5 rounded-full transition-all duration-300 ${
          theme === "dark" ? "bg-white/20 text-[var(--color-neon-purple)] neon-glow" : "text-gray-400 hover:text-white hover:bg-white/10"
        }`}
        aria-label="Dark Mode"
      >
        <Moon className="h-4 w-4" />
      </button>
    </div>
  );
}
