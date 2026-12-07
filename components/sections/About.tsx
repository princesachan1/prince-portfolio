"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type EducationItem } from "@/data/portfolio";

export const About = () => {
    const { about } = portfolioData;
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 2.0;
        }
    }, [about.image]);

    return (
        <section
            id="about"
            className="py-24 relative px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto"
        >
            <SectionHeading
                eyebrow="Background"
                subtitle="Bridging applied AI research and production-ready software engineering."
            >
                {about.title}
            </SectionHeading>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-7 space-y-5"
                >
                    {about.description.map((para: string, i: number) => (
                        <p key={i} className="text-base sm:text-lg text-muted leading-relaxed">
                            {para}
                        </p>
                    ))}

                    {/* Education Card */}
                    <div className="mt-8 pt-8 border-t border-border">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-5 flex items-center gap-3">
                            <span className="w-1.5 h-7 bg-foreground rounded-full" />
                            Education
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {about.education.map((edu: EducationItem, idx: number) => (
                                <motion.div
                                    key={edu.degree}
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-5 rounded-2xl bg-surface border border-border hover:border-foreground/40 transition-colors"
                                >
                                    <span className="inline-block font-mono text-xs text-muted px-2.5 py-1 rounded-md bg-surface-elevated mb-3">
                                        {edu.year}
                                    </span>
                                    <h4 className="font-display font-bold text-foreground text-base leading-snug">
                                        {edu.degree}
                                    </h4>
                                    <p className="text-sm text-muted mt-1.5">{edu.institution}</p>
                                    <p className="text-xs font-medium text-foreground/80 mt-2.5">
                                        {edu.details}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="lg:col-span-5 relative h-[380px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden shadow-2xl border border-border group order-first lg:order-last bg-zinc-950"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />
                    {about.image.endsWith(".mp4") || about.image.endsWith(".webm") ? (
                        <video
                            ref={videoRef}
                            src={about.image}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    ) : (
                        <Image
                            src={about.image}
                            alt="About Prince Sachan"
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                    )}

                    <div className="absolute top-5 right-5 w-14 h-14 border-t-2 border-r-2 border-white/60 rounded-tr-2xl z-20 pointer-events-none" />

                    <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-black/65 backdrop-blur-md border border-white/15 text-white">
                        <div>
                            <p className="text-xs font-mono uppercase tracking-wider text-white/65">
                                Based in
                            </p>
                            <p className="text-sm font-semibold">Dehradun, India</p>
                        </div>
                        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/15 text-white">
                            AI &amp; DS
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
