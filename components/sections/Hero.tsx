"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp } from "@/utils/animations";
import { portfolioData } from "@/data/portfolio";
import { LuDownload, LuArrowUpRight } from "react-icons/lu";

export const Hero = () => {
    const { hero } = portfolioData;

    return (
        <section
            id="hero"
            className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-4 sm:px-8 pt-20 pb-24"
        >
            {/* Architectural Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_60%,transparent_100%)]" />

            {/* Subtle Ambient Orbs */}
            <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-24 right-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl pointer-events-none will-change-transform"
            />
            <motion.div
                animate={{ scale: [1.15, 1, 1.15], opacity: [0.4, 0.2, 0.4] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -bottom-24 left-1/4 w-96 h-96 bg-foreground/5 rounded-full blur-3xl pointer-events-none will-change-transform"
            />

            <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
            >
                {/* Avatar */}
                <motion.div
                    className="relative w-32 h-32 sm:w-36 sm:h-36 mb-6"
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: "spring", stiffness: 260 }}
                >
                    <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-zinc-300 via-zinc-500 to-zinc-800 dark:from-zinc-700 dark:via-zinc-400 dark:to-white opacity-80 blur-[1px]" />
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-surface border-2 border-background shadow-xl">
                        <Image
                            src={hero.avatar}
                            alt={hero.name}
                            fill
                            sizes="144px"
                            className="object-cover"
                            priority
                        />
                    </div>
                </motion.div>

                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-5 rounded-full border border-border bg-surface/80 backdrop-blur-sm text-xs sm:text-sm font-medium text-foreground shadow-sm"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    {hero.badge}
                </motion.div>

                {/* Name */}
                <motion.p
                    className="text-lg sm:text-xl font-medium text-muted mb-3 tracking-wide"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Hi, I&apos;m <span className="text-foreground font-semibold">{hero.name}</span>
                </motion.p>

                {/* Display Headline */}
                <motion.h1
                    className="text-4xl sm:text-6xl lg:text-7xl font-display font-black text-foreground mb-6 tracking-tight leading-[1.03] max-w-4xl"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                >
                    {hero.title}
                </motion.h1>

                {/* Description */}
                <motion.p
                    className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto mb-9 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.32 }}
                >
                    {hero.description}
                </motion.p>

                {/* Actions */}
                <motion.div
                    className="flex flex-wrap gap-3.5 justify-center mb-12"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38 }}
                >
                    <a
                        href={hero.actions.primary.href}
                        className="group px-7 py-3.5 rounded-full bg-foreground text-background font-semibold hover:opacity-90 transition-all shadow-lg hover:-translate-y-0.5 flex items-center gap-2 text-sm sm:text-base"
                    >
                        {hero.actions.primary.text}
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </a>
                    <a
                        href={hero.actions.secondary.href}
                        className="px-7 py-3.5 rounded-full bg-surface text-foreground font-semibold border border-border hover:border-foreground transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm sm:text-base"
                    >
                        {hero.actions.secondary.text}
                    </a>
                    <a
                        href={hero.actions.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-7 py-3.5 rounded-full bg-surface-elevated text-foreground font-semibold border border-border hover:bg-foreground hover:text-background transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm sm:text-base"
                    >
                        <LuDownload className="w-4 h-4" />
                        Resume
                    </a>
                </motion.div>

                {/* Quick Highlights Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.46 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl"
                >
                    {hero.highlights.map((item) => {
                        const isLiveProduct = item.label === "Live Product";
                        const cardClasses =
                            "px-5 py-3.5 rounded-2xl bg-surface/90 backdrop-blur-sm border border-border text-left transition-all duration-200";

                        if (isLiveProduct) {
                            return (
                                <a
                                    key={item.label}
                                    href="https://freeautosubtitles.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${cardClasses} hover:border-foreground hover:-translate-y-0.5 group`}
                                >
                                    <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                                        {item.label}
                                    </span>
                                    <span className="font-semibold text-sm text-foreground flex items-center justify-between gap-2">
                                        {item.value}
                                        <LuArrowUpRight className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                    </span>
                                </a>
                            );
                        }

                        return (
                            <div key={item.label} className={cardClasses}>
                                <span className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-1">
                                    {item.label}
                                </span>
                                <span className="font-semibold text-sm text-foreground block">
                                    {item.value}
                                </span>
                            </div>
                        );
                    })}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.a
                href="#about"
                aria-label="Scroll to About section"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex"
            >
                <div className="w-6 h-10 rounded-full border-2 border-border flex items-start justify-center p-1.5">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2.2, repeat: Infinity }}
                        className="w-1.5 h-1.5 rounded-full bg-muted"
                    />
                </div>
            </motion.a>
        </section>
    );
};
