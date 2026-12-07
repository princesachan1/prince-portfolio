"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type SkillItem } from "@/data/portfolio";

const categorySpanMap: Record<string, string> = {
    "Programming Languages": "lg:col-span-2",
    "AI / ML Technologies": "lg:col-span-4",
    "Frameworks & Libraries": "lg:col-span-2",
    "Databases & Vector Stores": "lg:col-span-2",
    "Developer Tools & MLOps": "lg:col-span-2",
};

export const Skills = () => {
    const { skills } = portfolioData;

    return (
        <section id="skills" className="py-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
            <SectionHeading
                eyebrow="Capabilities"
                subtitle="Core languages, machine learning frameworks, and engineering tools used across my projects."
            >
                Tech Stack
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 w-full">
                {Object.entries(skills).map(([category, skillList], catIdx) => (
                    <motion.div
                        key={category}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: catIdx * 0.06, duration: 0.45 }}
                        className={`bg-zinc-950 dark:bg-surface p-6 sm:p-7 rounded-3xl border border-zinc-800 dark:border-border shadow-lg flex flex-col ${
                            categorySpanMap[category] ?? "lg:col-span-3"
                        }`}
                    >
                        <div className="flex items-center justify-between gap-3 mb-5">
                            <h3 className="text-lg sm:text-xl font-display font-bold text-white flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                                {category}
                            </h3>
                            <span className="font-mono text-xs text-zinc-400 px-2.5 py-0.5 rounded-full bg-white/10">
                                {skillList.length}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                            {skillList.map((skill: SkillItem) => (
                                <motion.div
                                    key={skill.name}
                                    whileHover={{ scale: 1.04, y: -2 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    className="flex items-center gap-2 px-3.5 py-2.5 bg-white/[0.08] hover:bg-white/[0.16] rounded-xl border border-white/10 transition-colors"
                                >
                                    <span className="text-lg text-white shrink-0">{skill.icon}</span>
                                    <span className="font-medium text-zinc-100 text-sm">
                                        {skill.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
