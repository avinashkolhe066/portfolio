import { useRef, useState } from "react";
import { Award, Code2, Monitor, Server, Brain, Wrench } from "lucide-react";
import TechChip from "../components/ui/TechChip";
import { certifications } from "../data/portfolio";
import Reveal from "../components/ui/Reveal";

// Edit this list to change what shows up. Content comes from the resume.
const groups = [
  {
    label: "Languages",
    icon: Code2,
    items: ["JavaScript", "Python", "SQL"],
  },
  {
    label: "Frontend",
    icon: Monitor,
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    label: "Backend",
    icon: Server,
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "Socket.IO", "MongoDB", "MySQL"],
  },
  {
    label: "AI / ML",
    icon: Brain,
    items: ["OpenAI API", "Gemini API", "RAG Pipelines", "Ollama", "TrOCR", "DINOv2", "ChromaDB"],
  },
  {
    label: "Tools",
    icon: Wrench,
    items: ["Git", "Postman", "VS Code", "Claude Code", "GitHub Copilot"],
  },
];

const css = `
@keyframes skill-rise {
  from { opacity: 0; transform: translateY(12px) scale(.96); }
  to   { opacity: 1; transform: none; }
}
.skill-rise { animation: skill-rise .45s cubic-bezier(.2,.7,.2,1) backwards; }
@media (prefers-reduced-motion: reduce) { .skill-rise { animation: none; } }
`;

// Keycap colors follow the selected theme.
const mix = (pct, base) => `color-mix(in srgb, rgb(var(--fg)) ${pct}%, ${base})`;
const keyTop = `linear-gradient(180deg, ${mix(20, "rgb(var(--card))")}, ${mix(9, "rgb(var(--card))")})`;
const keySide = mix(5, "rgb(var(--bg))");
const keyTopOn = "linear-gradient(180deg, rgb(var(--accent)), color-mix(in srgb, rgb(var(--accent)) 78%, black))";

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const group = groups[active];

  // Left / Right arrow keys move between keys
  const onKeyDown = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="mt-16 sm:mt-24">
      <style>{css}</style>

      <Reveal>
        <h3 className="text-xl font-semibold sm:text-2xl">What I work with</h3>
        <p className="mt-2 text-muted">Pick a key to explore my skills.</p>
      </Reveal>

      <Reveal className="mt-6 sm:mt-8">
        <div
          className="relative overflow-hidden rounded-[28px] border border-line px-3 pb-10 pt-10 sm:px-10 sm:pb-12 sm:pt-14"
          style={{
            background:
              "radial-gradient(110% 70% at 50% 0%, rgb(var(--accent) / 0.12), transparent 60%), rgb(var(--card) / 0.75)",
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(rgb(var(--fg) / 0.08) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage: "radial-gradient(ellipse at 50% 40%, black 25%, transparent 75%)",
            }}
          />

          <div className="relative mx-auto max-w-2xl">
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 h-24 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/40 blur-3xl transition-[left] duration-300 sm:h-28 sm:w-40"
              style={{ left: `${((active + 0.5) / groups.length) * 100}%` }}
            />
            <div role="tablist" aria-label="Skill categories" className="relative grid grid-cols-5">
              {groups.map((g, i) => {
                const on = i === active;
                const Icon = g.icon;
                return (
                  <button
                    key={g.label}
                    ref={(el) => (tabs.current[i] = el)}
                    role="tab"
                    id={`skill-tab-${i}`}
                    aria-selected={on}
                    aria-controls="skill-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className="group flex min-w-0 flex-col items-center px-1 focus:outline-none sm:px-2.5"
                  >
                    <span className="relative mb-2 block aspect-square w-full max-w-[104px] sm:mb-2.5">
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-[14px] sm:rounded-[20px]"
                        style={{
                          background: on ? "color-mix(in srgb, rgb(var(--accent)) 55%, black)" : keySide,
                          transform: "translateY(7px)",
                          boxShadow: "0 12px 20px rgb(0 0 0 / 0.35)",
                        }}
                      />
                      <span
                        className={`absolute inset-0 grid place-items-center rounded-[14px] border transition-all duration-150 group-active:translate-y-[6px] group-focus-visible:ring-2 group-focus-visible:ring-accent group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-bg sm:rounded-[20px] ${
                          on
                            ? "translate-y-[5px] border-white/30 text-bg"
                            : "border-white/10 text-fg group-hover:-translate-y-[3px]"
                        }`}
                        style={{
                          background: on ? keyTopOn : keyTop,
                          boxShadow: on
                            ? "inset 0 1px 0 rgb(255 255 255 / 0.45), inset 0 -3px 6px rgb(0 0 0 / 0.2), 0 0 34px rgb(var(--accent) / 0.55)"
                            : "inset 0 1px 0 rgb(255 255 255 / 0.2), inset 0 -3px 6px rgb(0 0 0 / 0.25)",
                        }}
                      >
                        <span
                          aria-hidden
                          className="absolute inset-[6px] rounded-[10px] sm:inset-[8px] sm:rounded-[14px]"
                          style={{
                            background: "radial-gradient(120% 120% at 50% 0%, rgb(255 255 255 / 0.10), transparent 60%)",
                            boxShadow: "inset 0 0 0 1px rgb(255 255 255 / 0.06)",
                          }}
                        />
                        <span className="absolute left-2 top-1.5 text-[10px] font-semibold opacity-70 max-[420px]:hidden sm:left-3.5 sm:top-2.5 sm:text-xs">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <Icon className="relative h-6 w-6 sm:h-9 sm:w-9" strokeWidth={1.5} />
                      </span>
                    </span>
                    <span className={`mt-1 text-[11px] max-[380px]:text-[10px] font-medium transition-colors sm:text-sm ${on ? "text-fg" : "text-muted group-hover:text-fg"}`}>
                      {g.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto mt-9 h-px w-40 bg-gradient-to-r from-transparent via-accent to-transparent sm:mt-12">
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_rgb(var(--accent))]" />
          </div>
          <div
            key={active}
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active}`}
            className="relative mx-auto mt-9 flex min-h-[12rem] max-w-3xl flex-wrap content-start justify-center gap-3 sm:mt-10 sm:min-h-[8rem]"
          >
            {group.items.map((name, i) => (
              <TechChip key={name} name={name} className="skill-rise" style={{ animationDelay: `${i * 55}ms` }} />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-12 sm:mt-16">
        <h3 className="mb-5 text-xl font-semibold sm:mb-6 sm:text-2xl">Certifications</h3>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.05} className="h-full">
            <div className="flex h-full items-start gap-4 rounded-3xl border border-line bg-card/80 p-5 transition-colors hover:border-accent/50 sm:p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                <Award size={20} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{c.title}</p>
                <p className="text-muted">{[c.by, c.date].filter(Boolean).join(", ")}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
