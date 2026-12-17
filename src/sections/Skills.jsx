import { useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Cloud, Sparkles } from "lucide-react";
import { SiPython } from "react-icons/si";
import { TechCard } from "../components/ui/TechChip";
import { certifications } from "../data/portfolio";
import Reveal from "../components/ui/Reveal";
import "./Skills.css";

// Edit this list to change what shows up. Content comes from the resume.
const groups = [
  {
    label: "Languages",
    items: ["JavaScript", "Python", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "Socket.IO", "MongoDB", "MySQL"],
  },
  {
    label: "AI / ML",
    items: ["OpenAI API", "Gemini API", "RAG Pipelines", "Ollama", "TrOCR", "DINOv2", "ChromaDB"],
  },
  {
    label: "Tools",
    items: ["Git", "Postman", "VS Code", "Claude Code", "GitHub Copilot"],
  },
];

const topics = {
  ai: { Icon: Sparkles, color: "text-violet-600 [[data-theme=dark]_&]:text-violet-300" },
  python: { Icon: SiPython, color: "text-amber-700 [[data-theme=dark]_&]:text-amber-300" },
  cloud: { Icon: Cloud, color: "text-sky-600 [[data-theme=dark]_&]:text-sky-300" },
};

function Certifications() {
  const reduced = useReducedMotion();
  return (
    <section aria-labelledby="certifications-title" className="mt-12 sm:mt-16">
      <h3 id="certifications-title" className="mb-5 text-xl font-semibold tracking-tight sm:mb-6 sm:text-2xl">
        Certifications
      </h3>
      <ul className="grid gap-3 md:grid-cols-3 md:gap-5">
        {certifications.map(({ title, by, date, topic }, index) => {
          const { Icon, color } = topics[topic] ?? { Icon: Award, color: "text-accent" };
          return (
            <m.li
              key={title}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className={color}
            >
              <div className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-line bg-card/75 p-4 transition duration-300 hover:border-current motion-safe:hover:-translate-y-1 md:flex-col md:items-start md:gap-6 md:p-5 lg:p-6">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 160 100"
                  fill="none"
                  stroke="currentColor"
                  className="pointer-events-none absolute -right-3 -top-2 w-32 opacity-10 transition duration-700 group-hover:opacity-30 motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:scale-110 md:w-44 md:opacity-25"
                >
                  {Array.from({ length: 14 }, (_, i) => (
                    <path key={i} d={`M${i * 6} 0 C${40 + i * 6} 85 110 ${-35 + i * 7} 170 ${22 + i * 6}`} />
                  ))}
                </svg>
                <span aria-hidden="true" className="relative grid size-11 shrink-0 place-items-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-110 md:size-12">
                  <span className="absolute inset-0 rounded-full bg-current opacity-10" />
                  <Icon className="size-6" />
                </span>
                <div className="relative flex flex-1 flex-col">
                  <h4 className="mb-1 text-balance font-semibold leading-snug tracking-tight text-fg md:mb-3 md:text-lg md:leading-snug">{title}</h4>
                  <p className="mt-auto flex flex-wrap items-center gap-x-2 text-sm text-muted">
                    {by}
                    {date && (
                      <>
                        <span aria-hidden="true" className="size-1 rounded-full bg-current" />
                        {date}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </m.li>
          );
        })}
      </ul>
    </section>
  );
}

// Keep an incomplete last row centered in its own arc.
function position(index, count, columns) {
  const rowStart = Math.floor(index / columns) * columns;
  const rowLength = Math.min(columns, count - rowStart);
  return (index - rowStart) - (rowLength - 1) / 2;
}

function SkillCards({ items }) {
  const deck = useRef(null);
  const visible = useInView(deck, { once: true });
  const count = items.length;
  const columns = count === 5 ? 3 : Math.min(4, count);
  const compact = count === 4 ? 2 : Math.min(3, count);

  return (
    <ul
      ref={deck}
      className="skill-deck"
      data-visible={visible}
      data-count={count}
      style={{ "--columns": columns, "--compact-columns": compact }}
    >
      {items.map((name, i) => (
        <li
          key={name}
          style={{
            animationDelay: `${i * 48}ms`,
            "--position": position(i, count, columns),
            "--compact-position": position(i, count, compact),
          }}
        >
          <TechCard name={name} />
        </li>
      ))}
    </ul>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const reduced = useReducedMotion();
  const group = groups[active];

  function onKeyDown(event, index) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const count = groups.length;
    let next;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown": next = (index + 1) % count; break;
      case "ArrowLeft":
      case "ArrowUp": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default:
        if (!/^[1-5]$/.test(event.key)) return;
        next = Number(event.key) - 1;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="mt-16 sm:mt-24">
      <Reveal y={reduced ? 0 : 16}>
        <h3 id="skills-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          What I <em className="font-serif font-bold text-accent">work with</em>
        </h3>
      </Reveal>
      <div className="skills-showcase">
        <div role="tablist" aria-labelledby="skills-title" className="skill-categories">
          {groups.map(({ label }, i) => (
            <button
              key={label}
              ref={(el) => { tabs.current[i] = el; }}
              role="tab"
              id={`skill-tab-${i}`}
              aria-selected={active === i}
              aria-controls="skill-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              <span aria-hidden="true" className="hidden font-mono text-xs md:block">
                {String(i + 1).padStart(2, "0")}
              </span>
              {label}
              <ArrowRight aria-hidden="true" className="ml-auto hidden size-5 md:block" />
            </button>
          ))}
        </div>
        <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`} tabIndex={0}>
          <SkillCards key={group.label} items={group.items} />
        </div>
      </div>
      <Certifications />
    </div>
  );
}
