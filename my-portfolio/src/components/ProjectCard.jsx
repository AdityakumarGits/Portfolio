import { motion } from "framer-motion";
import { ArrowUpRight, Github, Layers3, RadioTower } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  // Rotate accents so repeated cards feel related without becoming visually identical.
  const accent =
    index % 3 === 0
      ? "from-violet-400 via-cyan-300 to-emerald-300"
      : index % 3 === 1
        ? "from-cyan-300 via-blue-400 to-violet-400"
        : "from-emerald-300 via-cyan-300 to-indigo-400";

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative h-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/25 backdrop-blur-xl hover:shadow-glow-strong"
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent} opacity-80 transition-opacity group-hover:opacity-100`}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 animate-border-scan group-hover:opacity-80" />
      <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl transition group-hover:bg-cyan-300/20" />

      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <RadioTower size={13} />
              Featured Build
            </p>
            <h3 className="text-xl font-bold leading-tight text-white sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <div className="hidden rounded-lg border border-white/10 bg-white/[0.04] p-2 text-cyan-200 sm:block">
            <Layers3 size={18} />
          </div>
        </div>

        <p className="text-sm leading-7 text-slate-300">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.categories.map((category) => (
            <span
              key={category}
              className={`rounded-full bg-gradient-to-r ${accent} px-3 py-1 text-xs font-black text-slate-950 shadow-glow`}
            >
              {category}
            </span>
          ))}
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-slate-950/60 px-3 py-1 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-2">
          {project.metrics.map((metric) => (
            <div
              key={metric}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300"
            >
              <span className={`mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-r ${accent}`} />
              {metric}
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:shadow-glow"
            >
              Live
              <ArrowUpRight size={16} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-violet-300/60 hover:bg-violet-300/10 hover:text-white"
            >
              <Github size={16} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
