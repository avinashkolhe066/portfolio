import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../data/portfolio";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import ProjectModal from "../components/ui/ProjectModal";
import ProjectPreview, { ProjectTitle } from "../components/ui/ProjectPreview";

function ProjectCard({ project, active, onOpen }) {
  const preview = useRef(null);
  const timer = useRef(null);

  function cancelHover() {
    clearTimeout(timer.current);
    timer.current = null;
  }

  useEffect(() => {
    window.addEventListener("scroll", cancelHover, { passive: true });
    return () => {
      cancelHover();
      window.removeEventListener("scroll", cancelHover);
    };
  }, []);

  function open() {
    cancelHover();
    onOpen({ project, rect: preview.current.getBoundingClientRect() });
  }

  // Only actual mouse movement over the illustration starts the hover delay.
  function hover(event) {
    if (active || event.pointerType !== "mouse" || event.buttons) return;
    const { top, bottom } = preview.current.getBoundingClientRect();
    if (event.clientY < top || event.clientY > bottom) cancelHover();
    else if (!timer.current) timer.current = setTimeout(open, 450);
  }

  return (
    <article data-project={project.slug} className="group relative">
      <div ref={preview} className={active ? "opacity-0" : ""}>
        <ProjectPreview slug={project.slug} />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 sm:mt-5">
        <h3 className="text-2xl sm:text-3xl">
          <button
            onPointerMove={hover}
            onPointerLeave={cancelHover}
            onPointerDown={cancelHover}
            onClick={open}
            aria-label={`View details for ${project.title}`}
            aria-haspopup="dialog"
            className="inline-flex min-h-[44px] items-center gap-2 rounded after:absolute after:inset-0 focus-visible:outline-offset-4"
          >
            <ProjectTitle project={project} />
            <ArrowUpRight className="size-5 text-muted transition-colors group-hover:text-fg motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
          </button>
        </h3>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} code on GitHub`}
          className="relative inline-flex min-h-[44px] items-center gap-2 rounded text-sm font-medium text-muted transition-colors hover:text-fg focus-visible:outline-offset-4"
        >
          <FaGithub size={17} /> Code
        </a>
      </div>
      <p className="mt-1 max-w-lg text-balance leading-relaxed text-muted">{project.summary}</p>
    </article>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
      <SectionHeading title={<>Selected <span className="text-muted">Works</span></>} />
      <div className="grid gap-9 md:grid-cols-2 md:gap-6 lg:gap-10">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={reduced ? 0 : index * 0.12} y={reduced ? 0 : 20}>
            <ProjectCard project={project} active={open?.project === project} onOpen={setOpen} />
          </Reveal>
        ))}
      </div>
      <AnimatePresence onExitComplete={() => { setOpen(null); setClosing(false); }}>
        {open && !closing && <ProjectModal {...open} onClose={() => setClosing(true)} />}
      </AnimatePresence>
    </section>
  );
}
