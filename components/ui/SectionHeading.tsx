"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
    children: string;
    eyebrow?: string;
    subtitle?: string;
}

export const SectionHeading = ({ children, eyebrow, subtitle }: SectionHeadingProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center mb-14"
        >
            {eyebrow && (
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted mb-3">
                    {eyebrow}
                </span>
            )}
            <div className="flex items-center gap-4 justify-center">
                <span className="h-px w-10 sm:w-14 bg-border" />
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-foreground uppercase tracking-tight">
                    {children}
                </h2>
                <span className="h-px w-10 sm:w-14 bg-border" />
            </div>
            {subtitle && (
                <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};
