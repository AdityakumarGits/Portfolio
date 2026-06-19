
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  LoaderCircle,
  Mail,
  Send,
  X,
} from "lucide-react";
import { sectionReveal } from "../lib/motion";

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? "";
const FORM_ENDPOINT = import.meta.env.VITE_FORMSUBMIT_URL?.trim() ?? "";
const initialForm = { name: "", email: "", subject: "", message: "" };

function hasValidFormEndpoint(endpoint) {
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" && url.hostname === "formsubmit.co";
  } catch {
    return false;
  }
}

function formatProfileUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

const inputClasses =
  "peer w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 pb-3 pt-6 text-sm text-white outline-none transition placeholder:text-transparent focus:border-cyan-300/60 focus:bg-cyan-300/5 disabled:cursor-not-allowed disabled:opacity-60";

function FloatingField({ id, label, type = "text", as = "input", value, onChange, disabled }) {
  const Component = as;

  return (
    <label className="relative block" htmlFor={id}>
      <Component
        id={id}
        name={id}
        type={as === "input" ? type : undefined}
        placeholder={label}
        className={inputClasses}
        rows={as === "textarea" ? 5 : undefined}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required
      />
      <span className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-cyan-200">
        {label}
      </span>
    </label>
  );
}

function SuccessModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/85 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
            className="relative w-full max-w-md overflow-hidden rounded-lg border border-cyan-300/30 bg-slate-950 p-7 text-center shadow-glow-strong sm:p-9"
            initial={{ opacity: 0, scale: 0.82, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-accent-gradient" />
            <button
              type="button"
              onClick={onClose}
              className="focus-ring absolute right-3 top-3 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close success message"
            >
              <X size={19} />
            </button>

            <motion.div
              initial={{ scale: 0, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.12, type: "spring", stiffness: 380, damping: 18 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-cyan-300/40 bg-cyan-300/10 text-cyan-200 shadow-glow"
            >
              <CheckCircle2 size={34} />
            </motion.div>

            <h3 id="success-title" className="mt-6 text-2xl font-black text-white sm:text-3xl">
              Message Sent Successfully! 🎉
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Thanks for reaching out. I&apos;ll get back to you as soon as possible.
            </p>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              className="focus-ring mt-7 inline-flex min-w-32 items-center justify-center rounded-full bg-accent-gradient px-6 py-3 text-sm font-black text-slate-950 shadow-glow transition hover:scale-[1.03]"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Contact({ profile }) {
  const [form, setForm] = useState(initialForm);
  const [isSending, setIsSending] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [error, setError] = useState("");

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    setError("");

    if (!CONTACT_EMAIL || !hasValidFormEndpoint(FORM_ENDPOINT)) {
      console.error(
        "[Contact form] Missing or invalid VITE_CONTACT_EMAIL/VITE_FORMSUBMIT_URL configuration.",
      );
      setError("The contact form is temporarily unavailable. Please try again later.");
      return;
    }

    setIsSending(true);

    const payload = new FormData();
    // Keep these canonical field names explicit; FormSubmit uses them in its email template.
    payload.append("name", form.name.trim());
    payload.append("email", form.email.trim());
    payload.append("subject", form.subject.trim());
    payload.append("message", form.message.trim());
    payload.append("_subject", `Portfolio message: ${form.subject.trim()}`);
    payload.append("_template", "table");
    payload.append("_captcha", "false");

    let responseMeta = null;

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });

      const responseText = await response.text();
      let responseData = {};

      try {
        responseData = responseText ? JSON.parse(responseText) : {};
      } catch {
        responseData = { message: "FormSubmit returned a non-JSON response." };
      }

      responseMeta = {
        status: response.status,
        statusText: response.statusText,
        success: responseData.success,
        message: responseData.message,
      };

      const formSubmitConfirmed =
        responseData.success === true || responseData.success === "true";

      if (!response.ok || !formSubmitConfirmed) {
        throw new Error(responseData.message || "FormSubmit did not confirm delivery.");
      }

      setForm(initialForm);
      setIsSuccessOpen(true);
    } catch (submissionError) {
      console.error("[Contact form] FormSubmit request failed", {
        error: submissionError instanceof Error ? submissionError.message : String(submissionError),
        response: responseMeta,
      });
      setError("I couldn't send your message right now. Please try again in a moment.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <motion.div
        variants={sectionReveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-cyan-200">Contact</p>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
            Let&apos;s build something precise and fast.
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-400">
            Reach out for full-stack engineering roles, backend-heavy product work, or
            collaboration around React, APIs, and cloud deployment.
          </p>

          <div className="mt-8 grid gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-slate-200 transition hover:border-violet-300/50 hover:bg-violet-300/10"
            >
              <Linkedin size={19} />
              {formatProfileUrl(profile.linkedin)}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-slate-200 transition hover:border-cyan-300/50 hover:bg-cyan-300/10"
            >
              <Github size={19} />
              {formatProfileUrl(profile.github)}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="focus-ring inline-flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4 text-slate-200 transition hover:border-emerald-300/50 hover:bg-emerald-300/10"
            >
              <Mail size={19} />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <form className="glass-panel rounded-lg p-5 sm:p-7" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FloatingField id="name" label="Name" value={form.name} onChange={handleChange} disabled={isSending} />
            <FloatingField id="email" label="Email" type="email" value={form.email} onChange={handleChange} disabled={isSending} />
          </div>
          <div className="mt-4">
            <FloatingField id="subject" label="Subject" value={form.subject} onChange={handleChange} disabled={isSending} />
          </div>
          <div className="mt-4">
            <FloatingField id="message" label="Message" as="textarea" value={form.message} onChange={handleChange} disabled={isSending} />
          </div>

          <AnimatePresence initial={false}>
            {error && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-lg border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isSending}
            className="focus-ring mt-5 inline-flex min-w-40 w-full items-center justify-center gap-2 rounded-full bg-accent-gradient px-5 py-3 text-sm font-black text-slate-950 shadow-glow transition hover:scale-[1.01] disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100 sm:w-auto"
          >
            {isSending ? (
              <>
                Sending...
                <LoaderCircle className="animate-spin" size={17} />
              </>
            ) : (
              <>
                Send Message
                <Send size={17} />
              </>
            )}
          </button>
        </form>
      </motion.div>

      <SuccessModal isOpen={isSuccessOpen} onClose={() => setIsSuccessOpen(false)} />
    </section>
  );
}
