"use client";

import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />

      <footer className="py-10 pb-28 xl:pb-10 px-4 border-t border-border bg-surface/60">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p className="font-medium text-foreground">
            © {new Date().getFullYear()} Prince Sachan. Built with Next.js &amp; TypeScript.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://freeautosubtitles.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              FreeAutoSubtitles
            </a>
            <a
              href="https://github.com/princesachan1"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/princesachan/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={portfolioData.hero.actions.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
