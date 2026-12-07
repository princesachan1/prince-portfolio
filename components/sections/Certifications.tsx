"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type CertificationItem } from "@/data/portfolio";
import { LuAward, LuArrowUpRight } from "react-icons/lu";

export const Certifications = () => {
    const { certifications } = portfolioData;

    return (
        <section
            id="certifications"
            className="py-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto"
        >
            <SectionHeading
                eyebrow="Credentials"
                subtitle="Verified workshops and industry certifications in AI, Data Science, and Modeling."
            >
                Certifications
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {certifications.map((cert: CertificationItem, idx: number) => (
                    <motion.a
                        key={cert.title}
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ delay: idx * 0.08, duration: 0.45 }}
                        whileHover={{ y: -4 }}
                        className="group flex flex-col justify-between p-6 rounded-3xl bg-surface border border-border hover:border-foreground shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                        <div>
                            <div className="w-11 h-11 rounded-2xl bg-foreground text-background flex items-center justify-center mb-5">
                                <LuAward className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-display font-bold text-foreground leading-snug mb-2">
                                {cert.title}
                            </h3>
                            <p className="text-sm font-mono text-muted">{cert.issuer}</p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm font-semibold text-foreground">
                            <span>View Credential</span>
                            <LuArrowUpRight className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
};
