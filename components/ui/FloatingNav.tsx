"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    FaHome,
    FaUser,
    FaCode,
    FaFolderOpen,
    FaAward,
    FaEnvelope,
} from "react-icons/fa";

const navItems = [
    { name: "Home", href: "#hero", icon: <FaHome /> },
    { name: "About", href: "#about", icon: <FaUser /> },
    { name: "Skills", href: "#skills", icon: <FaCode /> },
    { name: "Projects", href: "#projects", icon: <FaFolderOpen /> },
    { name: "Certifications", href: "#certifications", icon: <FaAward /> },
    { name: "Contact", href: "#contact", icon: <FaEnvelope /> },
];

export const FloatingNav = () => {
    const [activeSection, setActiveSection] = useState("Home");

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY < 120) {
                setActiveSection("Home");
                return;
            }

            const nearBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
            if (nearBottom) {
                setActiveSection("Contact");
                return;
            }

            const scrollPosition = window.scrollY + 260;

            for (const item of navItems) {
                const section = document.querySelector(item.href) as HTMLElement | null;
                if (!section) continue;
                if (
                    scrollPosition >= section.offsetTop &&
                    scrollPosition < section.offsetTop + section.offsetHeight
                ) {
                    setActiveSection(item.name);
                    break;
                }
            }
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, name: string) => {
        e.preventDefault();
        setActiveSection(name);
        if (href === "#hero") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Desktop Floating Sidebar */}
            <motion.nav
                aria-label="Primary navigation"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden xl:block"
            >
                <div className="flex flex-col gap-2.5 p-3 rounded-3xl bg-zinc-950/90 dark:bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-2xl">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.name;
                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                aria-label={item.name}
                                aria-current={isActive ? "page" : undefined}
                                onClick={(e) => handleNavClick(e, item.href, item.name)}
                                className="group relative flex items-center"
                            >
                                <div
                                    className={`relative w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-200 ${
                                        isActive
                                            ? "bg-white text-zinc-950 shadow-md"
                                            : "text-zinc-400 hover:bg-white/10 hover:text-white"
                                    }`}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                </div>

                                <span className="absolute left-14 px-3 py-1.5 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap shadow-xl border border-white/10">
                                    {item.name}
                                </span>
                            </a>
                        );
                    })}
                </div>
            </motion.nav>

            {/* Mobile & Tablet Floating Bottom Bar */}
            <motion.nav
                aria-label="Mobile navigation"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 xl:hidden w-[min(92vw,420px)]"
            >
                <div className="flex justify-around items-center px-3 py-3 rounded-3xl bg-zinc-950/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-white/15 shadow-2xl">
                    {navItems.map((item) => {
                        const isActive = activeSection === item.name;
                        return (
                            <a
                                key={item.name}
                                href={item.href}
                                aria-label={item.name}
                                aria-current={isActive ? "page" : undefined}
                                onClick={(e) => handleNavClick(e, item.href, item.name)}
                                className="relative flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl transition-colors"
                            >
                                <span
                                    className={`text-lg transition-transform duration-200 ${
                                        isActive
                                            ? "text-white scale-110 -translate-y-0.5"
                                            : "text-zinc-500 hover:text-zinc-300"
                                    }`}
                                >
                                    {item.icon}
                                </span>
                                <span
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                                        isActive ? "bg-white scale-100" : "bg-transparent scale-0"
                                    }`}
                                />
                            </a>
                        );
                    })}
                </div>
            </motion.nav>
        </>
    );
};
