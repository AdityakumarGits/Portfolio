import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import ResumeModal from "./components/ResumeModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import resumePdf from "./assets/Aditya_Kumar_Resume.pdf";

export const profile = {
  name: "Aditya Kumar",
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? "",
  linkedin: import.meta.env.VITE_LINKEDIN_URL?.trim() ?? "",
  github: import.meta.env.VITE_GITHUB_URL?.trim() ?? "",
  resume: resumePdf,
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)","TypeScript", "Java", "Python"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Tailwind CSS", "HTML5", "CSS3","BootStrap"],
  },
  {
    title: "Backend",
    items: ["Node.JS", "Express.JS", "REST APIs","Next.JS"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL","Postgres"],
  },
  {
    title: "DevOps & Cloud",
    items: ["Docker", "GitHub Actions", "CI/CD", "MongoDB Atlas", "Vercel", "Render"],
  },
  {
    title: "Tools & Concepts",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "DSA",
      "OOP",
      "DBMS",
      "Computer Network",
      "Operating System",
      "System Design",
      "MVC Architecture",
      "Authentication & Authorization",
    ],
  },
];

export const projects = [
  {
    title: "AI-Powered Cattle Classifier & Management System",
    categories: ["AI", "MERN"],
    liveUrl: "https://cattle-breed-classification-system.vercel.app/",
    repoUrl: profile.github,
    stack: ["MERN", "Python", "Docker", "CI/CD", "EfficientNetB0", "GitHub Actions"],
    description:
      "Decoupled full-stack architecture with a Python ML microservice achieving 93.3% accuracy. Uses Multer RAM storage to bypass disk-write overheads and GitHub Actions for automated CI/CD.",
    metrics: ["93.3% ML accuracy", "Multer RAM storage", "Automated CI/CD"],
  },
  {
    title: "GOAI Real-Time Chat Application",
    categories: ["AI", "Utilities"],
    repoUrl: profile.github,
    stack: ["React.js", "Gemini API", "Node.js", "State Caching"],
    description:
      "Streaming data loops from Gemini API reduce messaging latency by 20%. Features custom Markdown parsing and glassmorphic messaging panels.",
    metrics: ["20% lower latency", "Streaming responses", "Custom Markdown"],
  },
  {
    title: "NovelNest Full-Stack Book Store Platform",
    categories: ["MERN"],
    repoUrl: profile.github,
    stack: ["MERN Stack", "JWT Authentication", "MVC", "MongoDB Indexing"],
    description:
      "Built with strict MVC principles. Uses signed JWT payloads in HTTP-only cookies to eliminate XSS paths, and single-field indexing lowering search latency by 35%.",
    metrics: ["35% lower search latency", "HTTP-only JWT", "MVC architecture"],
  },
  {
    title: "BotSpoof - Chatbot Application",
    categories: ["MERN", "Utilities"],
    repoUrl: profile.github,
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Tailwind CSS"],
    description:
      "Full-stack rule-based JavaScript chatbot with a real-time chat interface. Handles syntax arrays including closure, hoisting, and event loop concepts.",
    metrics: ["Rule-based JS engine", "Realtime chat UI", "Mongoose models"],
  },
  {
    title: "NoteKeeper - Full Stack Notes App",
    categories: ["MERN", "Utilities"],
    repoUrl: profile.github,
    stack: ["React", "Context API", "Express.js", "MongoDB", "Tailwind CSS"],
    description:
      "Complete CRUD notes application with a global state engine via Context API and a fully custom responsive dark-theme interface.",
    metrics: ["CRUD workflows", "Context API state", "Responsive dark UI"],
  },
  {
    title: "Movie Ticket Booking App",
    categories: ["Utilities"],
    repoUrl: profile.github,
    stack: ["React", "Vite", "Tailwind CSS"],
    description:
      "Movie booking experience with browsing catalogs, visual seat selection engines, and admin dashboards for managing listings.",
    metrics: ["Seat selection", "Admin dashboard", "Catalog browsing"],
  },
  {
    title: "Browser-Based Image Editor",
    categories: ["Utilities"],
    repoUrl: profile.github,
    stack: ["HTML5 Canvas API", "CSS3", "Vanilla JavaScript"],
    description:
      "Client-side enhancement tool supporting immediate uploads, custom adjustments like brightness, contrast, and blur, plus filter presets.",
    metrics: ["Canvas pipeline", "Instant uploads", "Filter presets"],
  },
  {
    title: "Snake Game",
    categories: ["Utilities"],
    repoUrl: profile.github,
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "LocalStorage"],
    description:
      "Retro arcade clone with score tracking, high-score persistency loops, and dynamic collision containment bounds.",
    metrics: ["Persistent scores", "Collision bounds", "Keyboard controls"],
  },
];

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-hidden bg-night-950 text-slate-100 antialiased">
      {/* Fixed ambient layers sit outside document flow so sections remain easy to reason about. */}
      <div className="pointer-events-none fixed inset-0 -z-10 bg-radial-cyber" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />

      <Navbar
        profile={profile}
        navItems={navItems}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main>
        <Hero profile={profile} onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills skillGroups={skillGroups} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>

      {/* A tiny motion accent adds depth without competing with the page content. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-10 left-6 hidden h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl lg:block"
        animate={{ x: [0, 22, 0], y: [0, -18, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <Footer profile={profile} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        resumeUrl={profile.resume}
      />
    </div>
  );
}
