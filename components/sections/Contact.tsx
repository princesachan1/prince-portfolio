"use client";

import { motion } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioData, type SocialItem } from "@/data/portfolio";
import { LuMail, LuMapPin, LuCopy, LuCheck } from "react-icons/lu";

export const Contact = () => {
    const { contact } = portfolioData;
    const form = useRef<HTMLFormElement>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(contact.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard API fallback ignored
        }
    };

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus("idle");
        setErrorMessage("");

        const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
            setErrorMessage(
                `Direct form is currently offline. Please email me at ${contact.email}.`
            );
            setStatus("error");
            setIsLoading(false);
            return;
        }

        if (form.current) {
            emailjs
                .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
                    publicKey: PUBLIC_KEY,
                })
                .then(
                    () => {
                        setStatus("success");
                        setIsLoading(false);
                        form.current?.reset();
                    },
                    (error: { text?: string }) => {
                        setErrorMessage(
                            error?.text || "Something went wrong. Please try again or email directly."
                        );
                        setStatus("error");
                        setIsLoading(false);
                    }
                );
        }
    };

    return (
        <section id="contact" className="py-24 pb-32 px-4 sm:px-8 lg:px-16 max-w-6xl mx-auto">
            <SectionHeading
                eyebrow="Contact"
                subtitle="Have a role, project, or collaboration in mind? Let's connect."
            >
                Get In Touch
            </SectionHeading>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 w-full">
                <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    className="lg:col-span-2 flex flex-col justify-between space-y-8"
                >
                    <div>
                        <h3 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4 leading-tight">
                            {contact.title}
                        </h3>
                        <p className="text-base sm:text-lg text-muted leading-relaxed mb-8">
                            {contact.description}
                        </p>

                        {/* Direct Info Cards */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-surface border border-border">
                                <div className="flex items-center gap-3 min-w-0">
                                    <span className="w-10 h-10 rounded-xl bg-surface-elevated flex items-center justify-center text-foreground shrink-0">
                                        <LuMail className="w-5 h-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <span className="block text-xs font-mono text-muted">
                                            Email
                                        </span>
                                        <a
                                            href={`mailto:${contact.email}`}
                                            className="text-sm font-semibold text-foreground hover:underline truncate block"
                                        >
                                            {contact.email}
                                        </a>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleCopyEmail}
                                    aria-label="Copy email address"
                                    className="px-3 py-1.5 rounded-lg bg-surface-elevated hover:bg-foreground hover:text-background text-foreground text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                                >
                                    {copied ? (
                                        <>
                                            <LuCheck className="w-3.5 h-3.5" />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <LuCopy className="w-3.5 h-3.5" />
                                            Copy
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-2xl bg-surface border border-border">
                                <span className="w-10 h-10 rounded-xl bg-surface-elevated flex items-center justify-center text-foreground shrink-0">
                                    <LuMapPin className="w-5 h-5" />
                                </span>
                                <div>
                                    <span className="block text-xs font-mono text-muted">
                                        Location
                                    </span>
                                    <span className="text-sm font-semibold text-foreground">
                                        {contact.location}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Socials */}
                    <div>
                        <span className="block text-xs font-mono uppercase tracking-wider text-muted mb-3">
                            Connect
                        </span>
                        <div className="flex flex-wrap gap-3">
                            {contact.socials.map((social: SocialItem) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                                    rel={
                                        social.href.startsWith("mailto:")
                                            ? undefined
                                            : "noopener noreferrer"
                                    }
                                    aria-label={social.label}
                                    title={social.label}
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-12 h-12 rounded-2xl bg-foreground text-background flex items-center justify-center text-xl transition-all shadow-sm hover:shadow-md"
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <motion.form
                    ref={form}
                    onSubmit={sendEmail}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    className="lg:col-span-3 space-y-5 bg-zinc-950 dark:bg-surface p-7 sm:p-8 rounded-3xl border border-zinc-800 dark:border-border shadow-xl"
                >
                    <div>
                        <label htmlFor="user_name" className="block text-sm font-semibold text-white mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            name="user_name"
                            id="user_name"
                            required
                            className="w-full px-4 py-3.5 bg-white/[0.08] border border-white/15 rounded-xl focus:outline-none focus:border-white text-white transition-all placeholder:text-zinc-500 text-sm sm:text-base"
                            placeholder="Your Name"
                        />
                    </div>
                    <div>
                        <label htmlFor="user_email" className="block text-sm font-semibold text-white mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="user_email"
                            id="user_email"
                            required
                            className="w-full px-4 py-3.5 bg-white/[0.08] border border-white/15 rounded-xl focus:outline-none focus:border-white text-white transition-all placeholder:text-zinc-500 text-sm sm:text-base"
                            placeholder="your@email.com"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                            Message
                        </label>
                        <textarea
                            name="message"
                            id="message"
                            rows={5}
                            required
                            className="w-full px-4 py-3.5 bg-white/[0.08] border border-white/15 rounded-xl focus:outline-none focus:border-white text-white transition-all resize-none placeholder:text-zinc-500 text-sm sm:text-base"
                            placeholder="Tell me about your project or opportunity..."
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3.5 bg-white text-zinc-950 font-bold rounded-xl hover:bg-zinc-200 shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                    >
                        {isLoading ? "Sending..." : "Send Message"}
                        {!isLoading && <span>→</span>}
                    </button>

                    {status === "success" && (
                        <p
                            role="status"
                            className="text-emerald-400 text-sm text-center font-medium pt-1"
                        >
                            Message sent successfully! I&apos;ll get back to you soon.
                        </p>
                    )}
                    {status === "error" && (
                        <p
                            role="alert"
                            className="text-rose-400 text-sm text-center font-medium pt-1"
                        >
                            {errorMessage || "Something went wrong. Please try again later."}
                        </p>
                    )}
                </motion.form>
            </div>
        </section>
    );
};
