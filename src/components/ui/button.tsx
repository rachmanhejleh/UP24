"use client";

import * as React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glass" | "outline";
}

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-xl px-6 py-3 font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[var(--color-neon-blue)] text-black hover:neon-glow hover:bg-cyan-300",
    secondary: "bg-[var(--color-neon-purple)] text-white hover:shadow-[0_0_15px_rgba(138,43,226,0.5)] hover:bg-purple-600",
    glass: "glass-panel hover:bg-white/20 hover:text-white dark:text-gray-200 dark:hover:text-white text-gray-800",
    outline: "border border-black/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 dark:text-white text-black",
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
