import { motion } from "framer-motion";
import { Code2, Cpu, ShieldCheck } from "lucide-react";
import { sectionReveal } from "../lib/motion";

const highlights = [
  {
    icon: Code2,
    title: "Full-stack delivery",
    copy: "React interfaces, Node APIs, database modeling, and deployment workflows shaped as cohesive products.",
  },
  {
    icon: Cpu,
    title: "System thinking",
    copy: "Comfortable with MVC boundaries, REST contracts, caching, indexing, and service decomposition.",
  },
  {
    icon: ShieldCheck,
    title: "Security aware",
    copy: "Authentication, authorization, HTTP-only JWT cookies, and defensive API design are part of the build.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="section-shell"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">About</p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Building polished interfaces on top of reliable engineering.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
            Aditya Kumar is a Software Engineer focused on high-quality web applications,
            backend systems, and cloud-ready product architecture. The work emphasizes
            measurable speed, secure data flows, and user experiences that feel precise.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="glass-panel rounded-lg p-5">
              <Icon className="text-cyan-200" size={24} />
              <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
