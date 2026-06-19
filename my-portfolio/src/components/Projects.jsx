import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const filters = ["All", "MERN", "AI", "Utilities"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Projects({ projects }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }

    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter, projects]);

  return (
    <section id="projects" className="py-24">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-200">
              Projects
            </p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
              Featured engineering work with measurable outcomes.
            </h2>
          </div>

          <div className="glass-panel flex w-full gap-1 overflow-x-auto rounded-lg p-1 sm:w-auto">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`focus-ring relative min-w-fit rounded-md px-4 py-2 text-sm font-bold transition ${
                    isActive
                      ? "text-slate-950 shadow-glow"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-md bg-accent-gradient"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeFilter}
          variants={container}
          initial="hidden"
          animate="show"
          className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredProjects.map((project, index) => (
            <motion.div key={project.title} variants={item}>
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
