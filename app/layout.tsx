import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ClientWrapper } from "@/components/ClientWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL("https://princeportfolio2.vercel.app"),
  title: "Prince Sachan | AI/ML Engineer & Full-Stack Developer",
  description:
    "Portfolio of Prince Sachan — MCA (AI & Data Science) student building on-device AI tools like FreeAutoSubtitles, NLP & RAG pipelines, and full-stack web applications.",
  keywords: [
    "Prince Sachan",
    "AI/ML Engineer",
    "Full-Stack Developer",
    "FreeAutoSubtitles",
    "NLP",
    "RAG",
    "WebGPU",
    "WebAssembly",
    "React",
    "Python",
  ],
  authors: [{ name: "Prince Sachan", url: "https://princeportfolio2.vercel.app" }],
  openGraph: {
    title: "Prince Sachan | AI/ML Engineer & Full-Stack Developer",
    description:
      "Creator of FreeAutoSubtitles. Building 100% in-browser AI, NLP/RAG pipelines, and scalable full-stack apps.",
    url: "https://princeportfolio2.vercel.app",
    siteName: "Prince Sachan Portfolio",
    type: "website",
    images: [
      {
        url: "/images/freeautosubtitles.png",
        width: 1200,
        height: 630,
        alt: "Prince Sachan — AI/ML & Full-Stack Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Sachan | AI/ML Engineer & Full-Stack Developer",
    description:
      "Creator of FreeAutoSubtitles. Building 100% in-browser AI, NLP/RAG pipelines, and scalable full-stack apps.",
    images: ["/images/freeautosubtitles.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} bg-background text-foreground font-sans antialiased selection:bg-foreground selection:text-background transition-colors duration-300`}
      >
        <ThemeProvider>
          <ClientWrapper>
            <div className="flex flex-col min-h-screen w-full relative">{children}</div>
          </ClientWrapper>
        </ThemeProvider>
      </body>
    </html>
  );
}
