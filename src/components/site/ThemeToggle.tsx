"use client";

import { useEffect } from "react";

// The main site and the Journal share one origin, including local storage.
const key = "asteriastar.theme";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem(key, theme);
  } catch {
    // The current page can still switch when persistence is blocked.
  }
}

export function ThemeToggle() {
  useEffect(() => {
    function restore() {
      try {
        document.documentElement.dataset.theme = localStorage.getItem(key) === "dark" ? "dark" : "light";
      } catch {
        // Leave the active theme alone in restricted browsing contexts.
      }
    }
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) restore();
    }
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return (
    <button type="button" onClick={toggleTheme}
      className="theme-toggle inline-grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-fg transition-colors hover:bg-nasa/10 hover:text-nasa">
      <span className="to-dark">
        <span className="sr-only">Switch to dark theme</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z" />
        </svg>
      </span>
      <span className="to-light">
        <span className="sr-only">Switch to light theme</span>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
      </span>
    </button>
  );
}
