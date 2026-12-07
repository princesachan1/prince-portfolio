"use client";

import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";
import { useTheme } from "@/contexts/ThemeContext";

export const ThemeToggle = () => {
    const { theme, toggleTheme, mounted } = useTheme();

    if (!mounted) return null;

    return (
        <motion.button
            type="button"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="fixed top-5 right-5 sm:top-7 sm:right-7 z-50 w-12 h-12 rounded-2xl bg-surface/90 backdrop-blur-xl border border-border shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group cursor-pointer"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
        >
            <motion.div
                initial={false}
                animate={{ rotate: theme === "dark" ? 180 : 0 }}
                transition={{ duration: 0.4, type: "spring" }}
            >
                {theme === "light" ? (
                    <FiMoon className="w-5 h-5 text-foreground" />
                ) : (
                    <FiSun className="w-5 h-5 text-foreground" />
                )}
            </motion.div>

            <span className="absolute top-full mt-2 right-0 px-3 py-1 rounded-lg bg-foreground text-background text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
                {theme === "light" ? "Dark Mode" : "Light Mode"}
            </span>
        </motion.button>
    );
};
