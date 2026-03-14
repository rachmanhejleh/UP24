"use client";

import * as React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowOnHover?: boolean;
}

export function GlassCard({ children, className = "", glowOnHover = true, ...props }: GlassCardProps) {
  return (
    <div
      className={`glass-panel p-6 ${glowOnHover ? "hover:neon-glow transition-all duration-300" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
