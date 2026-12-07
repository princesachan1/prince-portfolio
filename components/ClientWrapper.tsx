"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function ClientWrapper({ children }: { children: React.ReactNode }) {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <>
            <motion.div
                style={{ scaleX }}
                className="fixed top-0 left-0 right-0 h-[3px] bg-foreground origin-left z-[90] pointer-events-none"
            />
            <LoadingScreen />
            <ThemeToggle />
            <FloatingNav />
            {children}
        </>
    );
}
