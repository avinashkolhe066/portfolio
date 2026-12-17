import { useLayoutEffect, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Brain, FileSearch, Fingerprint, ScanText, Search, Upload, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { TechIcon } from "./TechChip";
import ProjectPreview, { ProjectTitle } from "./ProjectPreview";

const flows = {
  "rag-platform": [
    [Upload, "Upload a document"],
    [Search, "Retrieve relevant passages"],
    [Brain, "Ask Ollama or Gemini"],
    [BadgeCheck, "Get a cited answer or quiz"],
  ],
  eduverify: [
    [ScanText, "Read handwriting", "TrOCR"],
    [Fingerprint, "Check authenticity", "DINOv2"],
    [FileSearch, "Find matching text", "ChromaDB"],
  ],
};

function ProjectDetails({ project, onClose }) {
  return (
    <>
      <div className="sticky top-0 z-10 flex items-center justify-between bg-bg py-2 pl-5 pr-3 sm:pl-10 md:absolute md:inset-x-0 md:bg-transparent md:pr-5 md:pt-5">
        <div className="project-accent flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] sm:gap-3 sm:text-xs sm:tracking-[0.16em]">
          <span className="h-px w-6 bg-current" /> {project.category}
          <span className="text-muted">/ {project.year}</span>
        </div>
        <button onClick={onClose} aria-label="Close project"
          className="grid size-11 min-h-[40px] min-w-[40px] place-items-center rounded-full border border-line bg-bg/90 transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          <X size={20} />
        </button>
      </div>
      <header className="relative isolate overflow-hidden border-b border-line px-5 pb-6 pt-1 sm:px-10 md:pb-9 md:pt-[4.5rem]">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-[45%] items-center md:flex [&>div]:w-full [&>div]:border-transparent [mask-image:linear-gradient(to_right,transparent,black_40%,black_75%,transparent)]">
          <ProjectPreview slug={project.slug} />
        </div>
        <h2 id="project-modal-title" className="text-[clamp(2.6rem,8vw,5rem)] leading-[1.08]">
          <ProjectTitle project={project} />
        </h2>
        <p className="mt-3 text-balance leading-relaxed text-muted sm:text-lg md:max-w-[56%]">{project.subtitle}</p>
      </header>

      <div className="grid gap-6 px-5 py-6 sm:px-10 sm:py-8 md:grid-cols-[1.4fr_1fr] md:gap-10">
        <section>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Inside the project</h3>
          <ul className="mt-4 space-y-3">
            {project.points.map((point, i) => (
              <li key={point} className="flex gap-3 leading-relaxed text-muted sm:text-[0.9375rem]">
                <span aria-hidden className="project-accent mt-1 font-mono text-xs">0{i + 1}</span>
                {point}
              </li>
            ))}
          </ul>
        </section>
        <section className="md:border-l md:border-line md:pl-8">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">How it works</h3>
          <ol className="mt-4">
            {flows[project.slug].map(([Icon, label, tool]) => (
              <li key={label} className="relative flex items-center gap-3 pb-3 last:pb-0 [&:not(:last-child)]:before:absolute before:bottom-0 before:left-4 before:top-8 before:w-px before:bg-line">
                <span className="project-accent grid size-8 shrink-0 place-items-center rounded-full border border-line bg-card">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium">{label}
                  {tool && <span className="block font-mono text-xs text-muted">{tool}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="flex flex-col gap-5 border-t border-line px-5 py-5 sm:px-10 sm:py-6 md:flex-row md:items-center md:justify-between">
        <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-muted">
          {project.stack.map((tech) => (
            <li key={tech} className="inline-flex items-center gap-1.5">
              <TechIcon name={tech} size={15} />{tech}
            </li>
          ))}
        </ul>
        <a href={project.repo} target="_blank" rel="noreferrer"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-85">
          <FaGithub size={17} /> View source <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}

export default function ProjectModal({ project, rect, onClose }) {
  const dialog = useRef(null);
  const ready = useRef(false);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = dialog.current;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    window.__lenis?.stop();
    element.showModal();
    element.querySelector("button").focus({ preventScroll: true });
    return () => {
      element.close();
      root.style.overflow = prev;
      window.__lenis?.start();
    };
  }, []);

  // Both faces travel from the illustration's center to the viewport center.
  // They meet edge-on halfway through the turn and reverse on close.
  const from = {
    x: rect.left + rect.width / 2 - window.innerWidth / 2,
    y: rect.top + rect.height / 2 - window.innerHeight / 2,
  };
  const direction = from.x > 0 ? -1 : 1;
  const transition = { duration: reduced ? 0.12 : 0.68, ease: [0.45, 0, 0.15, 1] };
  const folded = reduced ? { opacity: 0 } : { ...from, rotateY: 180 * direction, scale: 0.65 };
  const face = { transformPerspective: 1800, backfaceVisibility: "hidden" };

  return (
    <dialog
      ref={dialog}
      data-project={project.slug}
      aria-labelledby="project-modal-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-fg backdrop:bg-transparent"
    >
      <m.div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onAnimationComplete={() => { ready.current = true; }}
        onClick={() => { if (ready.current) onClose(); }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={transition}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-3 sm:p-6">
        {!reduced && (
          <m.div
            aria-hidden="true"
            className="absolute"
            style={{ ...face, width: rect.width }}
            initial={{ ...from, rotateY: 0, scale: 1 }}
            animate={{ x: 0, y: 0, rotateY: -180 * direction, scale: 1.35 }}
            exit={{ ...from, rotateY: 0, scale: 1 }}
            transition={transition}
          >
            <ProjectPreview slug={project.slug} />
          </m.div>
        )}
        <m.div
          style={face}
          initial={folded}
          animate={reduced ? { opacity: 1 } : { x: 0, y: 0, rotateY: 0, scale: 1 }}
          exit={folded}
          transition={transition}
          className="pointer-events-auto relative w-full max-w-5xl overflow-hidden rounded-3xl border border-line bg-bg shadow-2xl"
        >
          <div data-lenis-prevent className="relative max-h-[90dvh] overflow-y-auto overscroll-contain [scrollbar-width:thin]">
            <ProjectDetails project={project} onClose={onClose} />
          </div>
        </m.div>
      </div>
    </dialog>
  );
}
