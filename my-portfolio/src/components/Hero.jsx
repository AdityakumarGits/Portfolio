import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";

const roles = ["Computer Science Engineer", "Full-Stack Developer", "Backend Specialist"];

export default function Hero({ profile, onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [characterCount, setCharacterCount] = useState(0);
  const activeRole = roles[roleIndex];

  useEffect(() => {
    const isComplete = characterCount === activeRole.length;
    const delay = isComplete ? 1500 : 55;
    const timeout = window.setTimeout(() => {
      if (isComplete) {
        setCharacterCount(0);
        setRoleIndex((current) => (current + 1) % roles.length);
      } else {
        setCharacterCount((count) => count + 1);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [activeRole, characterCount]);

  const displayedRole = useMemo(
    () => activeRole.slice(0, characterCount),
    [activeRole, characterCount],
  );

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28">
      <div className="section-shell grid items-center gap-12 pb-20 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-glow">
            Software Engineer building resilient full-stack products
          </p>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Aditya Kumar
          </h1>

          <div className="mt-6 min-h-10 text-2xl font-semibold text-slate-200 sm:text-3xl">
            <span className="gradient-text">{displayedRole}</span>
            <span className="ml-1 inline-block h-8 w-0.5 translate-y-1 bg-cyan-200 animate-soft-pulse" />
          </div>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I design and engineer fast, secure, and production-minded web systems across
            React, Node.js, databases, cloud workflows, and intelligent API integrations.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-3 text-sm font-bold text-slate-950 shadow-glow"
            >
              <Linkedin size={18} />
              LinkedIn
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:border-cyan-300/50 hover:bg-cyan-300/10"
            >
              <Github size={18} />
              GitHub
            </motion.a>
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenResume}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-emerald-300/50 hover:bg-emerald-300/10 hover:text-white"
            >
              <Download size={18} />
              Resume
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[420px]"
        >
          <div className="absolute inset-0 rounded-full bg-accent-gradient opacity-30 blur-3xl animate-soft-pulse" />
          <div className="glass-panel relative grid h-full place-items-center rounded-lg p-8">
            <div className="absolute inset-4 rounded-lg border border-cyan-300/15" />
            <div className="text-center">
              <div className="mx-auto grid h-28 w-28 place-items-center rounded-lg bg-accent-gradient text-4xl font-black text-slate-950 shadow-glow">
                AK
              </div>
              <p className="mt-8 text-sm uppercase tracking-[0.28em] text-slate-400">
                MERN / APIs / Cloud
              </p>
              <p className="mt-3 text-3xl font-black text-white">93.3% ML Accuracy</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Product-focused engineering with measurable performance wins.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 p-3 text-slate-300 transition hover:bg-white/10 md:inline-flex"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
