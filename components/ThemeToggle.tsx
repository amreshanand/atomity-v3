"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    // Respect system preference on mount
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setDark(mq.matches);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      className="toggle-btn"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <motion.span
        key={dark ? "moon" : "sun"}
        initial={{ rotate: -30, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="toggle-icon"
      >
        {dark ? "☀️" : "🌙"}
      </motion.span>

      <style jsx>{`
        .toggle-btn {
          position: fixed;
          inset-block-start: 20px;
          inset-inline-end: 20px;
          inline-size: 42px;
          block-size: 42px;
          border-radius: var(--radius-full);
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-subtle);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          z-index: 100;
          box-shadow: 0 2px 8px color-mix(in srgb, var(--color-text-primary) 8%, transparent);
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .toggle-btn:hover {
          background: color-mix(in srgb, var(--color-bg-card) 90%, var(--color-accent-primary));
        }
        .toggle-icon {
          display: block;
        }
      `}</style>
    </button>
  );
}
