"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { LuExternalLink, LuCheck } from "react-icons/lu";
import { FaGithub } from "react-icons/fa";

export const Projects = () => {
    const { projects } = portfolioData;
    const featuredProject = projects.find((p) => p.featured);
    const otherProjects = projects.filter((p) => !p.featured);

    return (
        <section id="projects" className="py-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
            <SectionHeading
                eyebrow="Selected Work"
                subtitle="Production applications and AI systems built from concept to deployment."
            >
                Featured Projects
            </SectionHeading>

            {/* Featured Project Spotlight — FreeAutoSubtitles */}
            {featuredProject && (
                <motion.article
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55 }}
                    className="group relative mb-10 rounded-3xl overflow-hidden bg-zinc-950 text-white border border-zinc-800 shadow-2xl"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        {/* Preview Image */}
                        <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-[#090a09] overflow-hidden flex items-center justify-center">
                            <Image
                                src={featuredProject.image}
                                alt={featuredProject.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-950/30" />

                            <div className="absolute top-5 left-5 z-20 flex flex-wrap items-center gap-2">
                                <span className="px-3 py-1 rounded-full bg-white text-zinc-950 font-mono text-xs font-bold tracking-wider uppercase shadow">
                                    01 · Featured
                                </span>
                                {featuredProject.badge && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-xs font-medium text-emerald-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                        {featuredProject.badge}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Details */}
                        <div className="lg:col-span-6 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                            <div>
                                <h3 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                                    {featuredProject.title}
                                </h3>
                                {featuredProject.subtitle && (
                                    <p className="text-sm sm:text-base font-mono text-zinc-400 mt-1.5 mb-5">
                                        {featuredProject.subtitle}
                                    </p>
                                )}

                                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-5">
                                    {featuredProject.description}
                                </p>

                                {featuredProject.highlights && featuredProject.highlights.length > 0 && (
                                    <ul className="space-y-2.5 mb-6">
                                        {featuredProject.highlights.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                                            >
                                                <span className="mt-1 w-4 h-4 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                                                    <LuCheck className="w-3 h-3 text-white" />
                                                </span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <div className="flex flex-wrap gap-2 mb-7">
                                    {featuredProject.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-xs font-semibold px-3 py-1.5 bg-white/10 text-zinc-100 rounded-lg border border-white/10"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                                {featuredProject.demo && (
                                    <a
                                        href={featuredProject.demo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 text-sm font-bold text-zinc-950 bg-white px-6 py-3.5 rounded-xl hover:bg-zinc-200 transition-all hover:-translate-y-0.5 shadow-lg"
                                    >
                                        <LuExternalLink className="w-4 h-4" />
                                        {featuredProject.demoLabel ?? "Live Site"}
                                    </a>
                                )}
                                <span className="text-xs font-mono text-zinc-400">
                                    freeautosubtitles.com · 0 KB uploaded
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.article>
            )}

            {/* Other Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {otherProjects.map((project: ProjectItem, index: number) => {
                    const projectNumber = String(index + (featuredProject ? 2 : 1)).padStart(2, "0");

                    return (
                        <motion.article
                            key={project.title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ delay: index * 0.08, duration: 0.45 }}
                            className="group relative flex flex-col h-full bg-surface text-foreground rounded-3xl overflow-hidden border border-border hover:border-foreground/50 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            {/* Number Badge */}
                            <div className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-zinc-950/90 text-white border border-white/20 backdrop-blur-md flex items-center justify-center font-mono font-bold text-xs shadow">
                                {projectNumber}
                            </div>

                            {/* Project Image */}
                            <div className="relative h-52 overflow-hidden bg-surface-elevated shrink-0">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="text-xl font-display font-bold text-foreground mb-2.5 leading-snug">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-muted mb-5 leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tech.map((t: string) => (
                                        <span
                                            key={t}
                                            className="text-xs font-medium px-2.5 py-1 bg-surface-elevated text-foreground rounded-lg border border-border"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-3 mt-auto pt-4 border-t border-border">
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold bg-foreground text-background px-4 py-2.5 rounded-xl hover:opacity-90 transition-all"
                                        >
                                            <FaGithub className="w-4 h-4" />
                                            GitHub
                                        </a>
                                    )}
                                    {project.demo && (
                                        <a
                                            href={project.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center gap-2 text-sm font-semibold text-foreground bg-transparent border border-foreground/30 hover:border-foreground hover:bg-foreground hover:text-background px-4 py-2.5 rounded-xl transition-all"
                                        >
                                            <LuExternalLink className="w-4 h-4" />
                                            {project.demoLabel ?? "Live Demo"}
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    );
                })}
            </div>
        </section>
    );
};
