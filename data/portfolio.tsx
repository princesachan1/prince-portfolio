import type { ReactNode } from "react";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaBrain,
    FaLanguage,
    FaEye,
    FaDatabase,
    FaServer,
    FaChartBar,
    FaCogs,
    FaRocket,
    FaMobileAlt,
} from "react-icons/fa";
import {
    SiPython,
    SiTypescript,
    SiTensorflow,
    SiPytorch,
    SiScikitlearn,
    SiOpencv,
    SiHuggingface,
    SiReact,
    SiFastapi,
    SiNextdotjs,
    SiStreamlit,
    SiLangchain,
    SiPostgresql,
    SiMysql,
    SiDocker,
    SiGit,
} from "react-icons/si";
import { TbPrompt, TbDatabaseSearch, TbApi } from "react-icons/tb";
import { LuGlobe } from "react-icons/lu";

export interface SkillItem {
    name: string;
    icon: ReactNode;
}

export interface EducationItem {
    degree: string;
    institution: string;
    year: string;
    details: string;
}

export interface ProjectItem {
    title: string;
    subtitle?: string;
    badge?: string;
    featured?: boolean;
    description: string;
    highlights?: string[];
    tech: string[];
    image: string;
    github?: string;
    demo?: string;
    demoLabel?: string;
}

export interface CertificationItem {
    title: string;
    issuer: string;
    credentialUrl: string;
}

export interface SocialItem {
    label: string;
    icon: ReactNode;
    href: string;
}

export const portfolioData = {
    hero: {
        name: "Prince Sachan",
        badge: "Open to AI/ML & Full-Stack Roles",
        title: "AI/ML Engineer & Full-Stack Developer",
        description:
            "MCA (AI & Data Science) student building practical intelligent systems — from 100% in-browser AI video captioning to NLP, RAG pipelines, and full-stack applications optimized for consumer hardware.",
        avatar: "/images/avatar.png",
        highlights: [
            { label: "Live Product", value: "FreeAutoSubtitles.com" },
            { label: "Focus", value: "On-Device AI, NLP & RAG" },
            { label: "Education", value: "MCA (AI & DS) · DBUU" },
        ],
        actions: {
            primary: { text: "View Projects", href: "#projects" },
            secondary: { text: "Contact Me", href: "#contact" },
            resume: "https://drive.google.com/file/d/1dWQtnWRz4C_Bs43f0fTAi8smviqOjSHZ/view?usp=sharing",
        },
    },

    about: {
        title: "About Me",
        description: [
            "I am an MCA student specializing in Artificial Intelligence and Data Science, passionate about building intelligent systems that solve real-world problems cleanly and reliably.",
            "My work spans NLP, RAG-based systems, computer vision, and on-device AI — including experimenting with model training, fine-tuning, and inference optimization on consumer GPUs and browsers.",
            "I am actively seeking opportunities in AI/ML, data science, or applied engineering where I can ship impactful products and learn from experienced teams.",
        ],
        education: [
            {
                degree: "Master of Computer Applications (MCA)",
                institution: "Dev Bhoomi Uttarakhand University (DBUU), Dehradun",
                year: "Sep. 2025 – Present",
                details: "Specialization in AI & Data Science",
            },
            {
                degree: "Bachelor of Computer Applications (BCA)",
                institution: "Babu Banarasi Das University, Lucknow",
                year: "2021 – 2024",
                details: "Specialization in AI & Data Science",
            },
        ] as EducationItem[],
        image: "/video2.mp4",
    },

    skills: {
        "Programming Languages": [
            { name: "Python", icon: <SiPython /> },
            { name: "TypeScript", icon: <SiTypescript /> },
        ],
        "AI / ML Technologies": [
            { name: "PyTorch", icon: <SiPytorch /> },
            { name: "TensorFlow", icon: <SiTensorflow /> },
            { name: "Scikit-learn", icon: <SiScikitlearn /> },
            { name: "OpenCV", icon: <SiOpencv /> },
            { name: "Hugging Face", icon: <SiHuggingface /> },
            { name: "NLP", icon: <FaLanguage /> },
            { name: "Computer Vision", icon: <FaEye /> },
            { name: "RAG", icon: <TbDatabaseSearch /> },
            { name: "Prompt Engineering", icon: <TbPrompt /> },
            { name: "Fine-Tuning", icon: <FaBrain /> },
        ],
        "Frameworks & Libraries": [
            { name: "React", icon: <SiReact /> },
            { name: "React Native", icon: <FaMobileAlt /> },
            { name: "FastAPI", icon: <SiFastapi /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
            { name: "Streamlit", icon: <SiStreamlit /> },
            { name: "LangChain", icon: <SiLangchain /> },
        ],
        "Databases & Vector Stores": [
            { name: "PostgreSQL", icon: <SiPostgresql /> },
            { name: "MySQL", icon: <SiMysql /> },
            { name: "SQL Server", icon: <FaServer /> },
            { name: "ChromaDB", icon: <FaDatabase /> },
        ],
        "Developer Tools & MLOps": [
            { name: "Docker", icon: <SiDocker /> },
            { name: "Git & GitHub", icon: <SiGit /> },
            { name: "CI/CD", icon: <FaCogs /> },
            { name: "REST APIs", icon: <TbApi /> },
            { name: "Model Deployment", icon: <FaRocket /> },
            { name: "Power BI", icon: <FaChartBar /> },
        ],
    } as Record<string, SkillItem[]>,

    projects: [
        {
            title: "FreeAutoSubtitles",
            subtitle: "100% Client-Side AI Video Captioning Platform",
            badge: "Live in Production",
            featured: true,
            description:
                "Built and deployed a 100% client-side AI video captioning web app running speech-to-text locally in the browser with WebGPU and WebAssembly — ensuring zero media uploads, zero server inference costs, and offline reuse via local model caching.",
            highlights: [
                "On-device multilingual transcription for English, Hindi (with 1-click Devanagari-to-Hinglish transliteration), and Spanish using audio noise reduction and pause-based speech chunking.",
                "Interactive caption editor featuring an audio waveform timeline, animated subtitle styles, and 9:16 reframing for Reels & Shorts.",
                "Watermark-free in-browser MP4 video burn-in alongside SRT, VTT, and ASS subtitle exports.",
            ],
            tech: ["React", "TypeScript", "ONNX Runtime", "WebGPU", "WebAssembly"],
            image: "/images/freeautosubtitles.png",
            demo: "https://freeautosubtitles.com/",
            demoLabel: "Launch Live Site",
        },
        {
            title: "InstantLedger — AI Expense Tracker",
            description:
                "Built an Android expense tracker with 3 AI-driven input pipelines: SMS notification listener, receipt OCR scanner (Computer Vision), and voice-to-expense NLP parser, powered by a custom spaCy NER model and FastAPI backend with JWT authentication.",
            tech: ["React Native", "FastAPI", "PostgreSQL", "PaddleOCR", "spaCy", "JWT"],
            image: "/images/instantledger.jpg",
            github: "https://github.com/princesachan1/Expense_app",
        },
        {
            title: "RAG-Based Legal Chatbot",
            description:
                "Built a Retrieval-Augmented Generation (RAG) chatbot with Streamlit, LangChain, and Qwen for Indian legal queries, implementing semantic search with ChromaDB embeddings across 32 legal documents to contextually ground responses.",
            tech: ["RAG", "Streamlit", "LangChain", "Qwen", "ChromaDB"],
            image: "/images/legal_bot.JPG",
            github: "https://github.com/princesachan1/Project-AiLegalBot",
            demo: "https://huggingface.co/spaces/Ragabhai/Legal-Bot",
            demoLabel: "Live Demo",
        },
        {
            title: "Verdant-EcoSystem",
            description:
                "A full-stack food delivery platform featuring AI-driven analytics, real-time intelligence dashboards, and eco-rewards — built with React, Flask, PostgreSQL, and high-performance C modules.",
            tech: ["React", "Python", "Flask", "PostgreSQL", "C"],
            image: "/images/verdantproject.JPG",
            github: "https://github.com/princesachan1/verdant-EcoSystem",
            demo: "https://verdant-eco-system.vercel.app/",
            demoLabel: "Live Demo",
        },
    ] as ProjectItem[],

    certifications: [
        {
            title: "AI Code Sarathi — AI-Assisted Developer Workshop",
            issuer: "TruScholar Verified Credential",
            credentialUrl: "https://app.truscholar.io/profile?credId=6a0ffe9fdaff3a6b49f80e4f",
        },
        {
            title: "Predictive Modeling Fundamentals",
            issuer: "IBM Skills Network",
            credentialUrl: "https://courses.cognitiveclass.ai/certificates/0758df5371564ed0930904777dfaac00",
        },
        {
            title: "AI/DS Industry Certification",
            issuer: "Verified Credential",
            credentialUrl: "https://drive.google.com/file/d/19WJ9-qKYAYOu2yWQ_Kx8KdvdMqx5LE1M/view?usp=sharing",
        },
    ] as CertificationItem[],

    contact: {
        title: "Let's Build Something Meaningful",
        description:
            "I'm actively looking for AI/ML, data science, and full-stack opportunities — and always open to collaborating on ambitious projects. Feel free to reach out!",
        email: "prince21sachan@gmail.com",
        location: "Dehradun, India",
        socials: [
            { label: "GitHub", icon: <FaGithub />, href: "https://github.com/princesachan1" },
            { label: "LinkedIn", icon: <FaLinkedin />, href: "https://www.linkedin.com/in/princesachan/" },
            { label: "FreeAutoSubtitles", icon: <LuGlobe />, href: "https://freeautosubtitles.com/" },
            { label: "Email", icon: <FaEnvelope />, href: "mailto:prince21sachan@gmail.com" },
        ] as SocialItem[],
    },
};
