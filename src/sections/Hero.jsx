import { TechIcon } from "../components/ui/TechChip";
import { profile } from "../data/portfolio";
import { scrollToId } from "../lib/scrollTo";

const PHOTO = "/avinash.jpg"; // put your photo in /public and match the name

const STACK = ["React", "Node.js", "Python", "FastAPI", "MongoDB", "GitHub"];

const css = `
@keyframes hero-rise {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: none; }
}
.hero-rise { animation: hero-rise .8s cubic-bezier(.2,.7,.2,1) both; }
@media (prefers-reduced-motion: reduce) {
  .hero-rise { animation: none; }
}
`;

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Download() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  );
}

function Mail() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function Trophy() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <style>{css}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-48 -top-48 -z-10 h-[560px] w-[560px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, rgb(var(--accent)), transparent 70%)" }}
      />
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-8 px-5 pb-12 pt-14 sm:gap-12 sm:pb-32 sm:pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* LEFT: text */}
        <div>
          <div className="hero-rise flex flex-wrap items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-full border border-fg/15 bg-fg/[0.03] px-3.5 py-1.5 font-medium text-fg">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to internships and fresher roles
            </span>
          </div>

          <h1
            className="hero-rise mt-6 text-[clamp(2.25rem,9vw,3rem)] font-semibold leading-[1.1] tracking-tight text-fg max-sm:text-balance sm:mt-8 sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            I build modern web applications with intelligent solutions.
          </h1>

          <p
            className="hero-rise mt-4 max-w-xl leading-relaxed text-muted sm:mt-7 sm:text-lg sm:leading-relaxed"
            style={{ animationDelay: "160ms" }}
          >
            Full-Stack Developer focused on React, clean user interfaces, reliable backend systems and AI-powered applications.
          </p>

          <div
            className="hero-rise mt-6 grid grid-cols-2 items-center gap-2 sm:mt-9 sm:flex sm:flex-wrap sm:gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToId("contact");
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-2 py-2.5 font-semibold text-bg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-2.5 sm:px-6 sm:py-3.5"
            >
              <Mail />
              Get in touch
            </a>
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                scrollToId("projects");
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-fg/15 bg-fg/[0.03] px-2 py-2.5 font-semibold text-fg transition hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 sm:py-3.5"
            >
              View projects
              <ArrowUpRight />
            </a>
            <a
              href={profile.resume}
              download="Avinash_Kolhe_Resume.pdf"
              className="col-span-2 inline-flex min-h-[44px] items-center justify-self-center gap-2 rounded-full px-4 py-2 font-semibold text-fg transition hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-3.5"
            >
              Download CV
              <Download />
            </a>
          </div>

          <div
            className="hero-rise mt-5 flex max-w-xl items-center gap-3 border-t border-line pt-4 sm:mt-12 sm:gap-5 sm:pt-6"
            style={{ animationDelay: "320ms" }}
          >
            <span className="text-sm text-muted">Core stack</span>
            <ul className="flex flex-wrap items-center gap-3 text-fg sm:gap-4">
              {STACK.map((name) => (
                <li key={name} title={name}>
                  <TechIcon name={name} size={24} className="max-sm:size-6" role="img" aria-label={name} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT: photo card */}
        <div
          className="hero-rise relative aspect-[4/5] w-full max-w-xs justify-self-center overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-fg/[0.06] to-bg sm:max-w-md lg:justify-self-end"
          style={{ animationDelay: "200ms" }}
        >
          <div aria-hidden="true" className="absolute inset-x-0 bottom-20 top-0 grid place-items-center">
            <span className="aspect-[503/280] w-1/2 bg-fg" style={{ mask: "url(/favicon.svg) center / contain no-repeat" }} />
          </div>
          <img
            src={PHOTO}
            alt="Avinash Kolhe"
            className="relative h-full w-full object-cover object-top"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>
      </div>
    </section>
  );
}
