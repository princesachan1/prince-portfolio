"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export const LoadingScreen = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const alreadySeen = sessionStorage.getItem("portfolio_intro_seen") === "1";
        sessionStorage.setItem("portfolio_intro_seen", "1");

        const timer = setTimeout(
            () => {
                setIsLoading(false);
            },
            alreadySeen ? 0 : 650
        );

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950 text-white"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.4, ease: "easeInOut" },
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <div className="w-16 h-16 rounded-2xl border border-white/20 flex items-center justify-center font-display font-black text-2xl tracking-tight">
                            PS
                        </div>
                        <span className="font-mono text-white/60 text-xs tracking-[0.28em] uppercase">
                            Prince Sachan
                        </span>
                    </motion.div>

                    <motion.div
                        className="absolute bottom-0 left-0 h-[3px] bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};
