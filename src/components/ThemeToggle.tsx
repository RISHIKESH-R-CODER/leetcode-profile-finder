import { useState, useEffect } from "react";

type Mode = "dark" | "light";

export default function ThemeToggle({ mode, onToggle }: { mode: Mode; onToggle: (m: Mode) => void }) {
  return (
    <button
      onClick={() => onToggle(mode === "dark" ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="p-2.5 rounded-full border transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/60"
      style={{
        backgroundColor: mode === "dark" ? "#1e2433" : "#ffffff",
        borderColor: mode === "dark" ? "#2e3648" : "#e2e8f0",
        color: mode === "dark" ? "#f5b26b" : "#ea7317",
      }}
    >
      {mode === "dark" ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3a9 9 0 109 9 7 7 0 01-9-9z" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      )}
    </button>
  );
}
