import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Github, Linkedin, Menu, X } from "lucide-react";

const menuVariants = {
  closed: { opacity: 0, y: -16, scale: 0.98 },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: "easeOut" },
  },
};

export default function Navbar({ profile, navItems, onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // The nav compresses after the first few pixels to preserve vertical space while scrolling.
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    // Lock background scroll while the mobile menu is open.
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-3" : "py-5"
      }`}
    >
      <nav className="section-shell">
        <div className="glass-panel flex items-center justify-between rounded-lg px-4 py-3 sm:px-5">
          <a
            href="#home"
            onClick={closeMenu}
            className="focus-ring group inline-flex items-center gap-3 rounded-full"
            aria-label="Go to home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-gradient text-sm font-black text-slate-950 shadow-glow">
              AK
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-sm font-semibold text-white">Aditya Kumar</span>
              <span className="block text-xs text-slate-400">Software Engineer</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={onOpenResume}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:text-white hover:shadow-glow-emerald"
            >
              <FileText size={17} />
              Resume
            </button>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-200"
              aria-label="Open Aditya Kumar's GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-violet-300/60 hover:bg-violet-300/10 hover:text-violet-200"
              aria-label="Open Aditya Kumar's LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="focus-ring rounded-full border border-white/10 p-2.5 text-slate-100 transition hover:bg-white/10 md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="section-shell mt-3 md:hidden"
          >
            <div className="glass-panel rounded-lg p-3">
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className="focus-ring rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    closeMenu();
                    onOpenResume();
                  }}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-300/10 px-4 py-3 text-sm font-semibold text-emerald-100"
                >
                  <FileText size={17} />
                  Resume
                </button>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100"
                >
                  <Github size={17} />
                  GitHub
                </a>
              </div>
              <div className="mt-2 grid">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100"
                >
                  <Linkedin size={17} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
