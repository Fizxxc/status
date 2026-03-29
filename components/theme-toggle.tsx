"use client";

import Script from "next/script";
import { motion } from "framer-motion";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const LordIcon = "lord-icon" as any;

  return (
    <>
      <Script src="https://cdn.lordicon.com/lordicon.js" strategy="afterInteractive" />
      <motion.button
        whileTap={{ scale: 0.94 }}
        whileHover={{ scale: 1.04 }}
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200/80 bg-white/80 shadow-soft transition dark:border-brand-900/70 dark:bg-slate-900/80"
      >
        {theme === "light" ? (
          <LordIcon
            src="https://cdn.lordicon.com/ivhjpjsw.json"
            trigger="hover"
            colors="primary:#16a34a,secondary:#22c55e"
            style={{ width: "28px", height: "28px" }}
          />
        ) : (
          <LordIcon
            src="https://cdn.lordicon.com/lecprnjb.json"
            trigger="hover"
            colors="primary:#22c55e,secondary:#86efac"
            style={{ width: "28px", height: "28px" }}
          />
        )}
      </motion.button>
    </>
  );
}
