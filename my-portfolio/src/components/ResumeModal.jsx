import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, X } from "lucide-react";

export default function ResumeModal({ isOpen, onClose, resumeUrl }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/80 p-3 backdrop-blur-xl sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          onMouseDown={onClose}
        >
          <motion.div
            className="glass-panel relative flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg shadow-glow-strong"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
                  Resume Preview
                </p>
                <h2 className="mt-1 text-lg font-bold text-white">Aditya_Kumar_Resume.pdf</h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  download="Aditya_Kumar_Resume.pdf"
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-emerald-300/60 hover:bg-emerald-300/10 hover:text-white"
                >
                  <Download size={16} />
                  Download
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-white"
                >
                  <ExternalLink size={16} />
                  Open
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="focus-ring rounded-full border border-white/10 p-2 text-slate-200 transition hover:border-rose-300/60 hover:bg-rose-300/10 hover:text-white"
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-slate-950">
              <iframe
                src={`${resumeUrl}#view=FitH`}
                title="Aditya Kumar Resume"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
