"use client";
import { Moon, Sun } from "lucide-react";
export function Theme({ fr }: { fr: boolean }) {
  return (
    <button
      className="theme"
      aria-label={fr ? "Changer de thème" : "Switch theme"}
      onClick={() => {
        const root = document.documentElement;
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        try {
          localStorage.setItem("portfolio-theme", root.dataset.theme);
        } catch {}
      }}
    >
      <Moon aria-hidden size={18} />
      <Sun aria-hidden size={18} />
    </button>
  );
}
