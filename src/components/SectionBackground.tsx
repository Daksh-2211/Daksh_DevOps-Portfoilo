"use client";

interface SectionBackgroundProps {
  className?: string;
}

export default function SectionBackground({ className = "" }: SectionBackgroundProps) {
  return (
    <div
      className={`absolute inset-0 opacity-[0.06] dark:opacity-[0.08] pointer-events-none select-none z-0 ${className}`}
      style={{
        backgroundImage: `radial-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: "24px 24px, 48px 48px, 48px 48px",
      }}
    />
  );
}
