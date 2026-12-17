import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Bot, Check } from "lucide-react";

const signal = {
  idle: { opacity: 0 },
  play: {
    opacity: [0, 1, 1, 0],
    strokeDashoffset: [20, -205],
    transition: { duration: 1.5, ease: "easeInOut", repeat: 1, repeatDelay: 0.3 },
  },
};

function AgentChip() {
  const face = useId();
  return (
    <>
      {/* Mirror the traces around the processor. */}
      {["", "translate(480 0) scale(-1 1)"].map((mirror) => (
        <g key={mirror} transform={mirror}>
          {[
            "M64 48H120L166 94H192",
            "M26 116H192",
            "M64 184H120L166 138H192",
          ].map((d) => (
            <g key={d} stroke="currentColor" strokeWidth="1.5" fill="none">
              <path d={d} opacity=".32" />
              <m.path d={d} variants={signal} strokeDasharray="20 240" strokeLinecap="round" />
            </g>
          ))}
          <g fill="currentColor">
            <circle cx="64" cy="48" r="3" />
            <circle cx="26" cy="116" r="3" />
            <circle cx="64" cy="184" r="3" />
          </g>
        </g>
      ))}
      <g stroke="currentColor">
        <rect x="170" y="46" width="140" height="140" rx="38" fill="none" opacity=".22" />
        <rect x="181" y="57" width="118" height="118" rx="30" fill="#102749" />
        <rect x="191" y="67" width="98" height="98" rx="22" fill={`url(#${face})`} strokeOpacity=".6" />
      </g>
      <linearGradient id={face} x2="1" y2="1">
        <stop stopColor="#498ef9" />
        <stop offset="1" stopColor="#12265c" />
      </linearGradient>
      <Bot x="206" y="82" size={68} color="white" strokeWidth={1.6} />
    </>
  );
}

function DocumentScan() {
  const face = useId();
  return (
    <>
      <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M145 58V43Q145 33 155 33H170M310 33H325Q335 33 335 43V58M145 174V189Q145 199 155 199H170M310 199H325Q335 199 335 189V174" opacity=".65" />
        <rect x="188" y="48" width="104" height="136" rx="12" fill="#123632" transform="rotate(-10 240 116)" opacity=".45" />
        <rect x="188" y="48" width="104" height="136" rx="12" fill={`url(#${face})`} strokeWidth="1.5" />
        <path d="M206 74H234M206 93H274M206 105H265M206 117H273" strokeWidth="4" opacity=".55" />
        <path d="M205 155C232 138 228 123 218 142S218 156 231 145Q227 161 243 149L252 149" stroke="#d1fff2" />
      </g>
      <linearGradient id={face} x2="1" y2="1">
        <stop stopColor="#22796c" />
        <stop offset="1" stopColor="#0b2829" />
      </linearGradient>
      <m.g variants={{
        idle: { opacity: 0 },
        play: { y: [42, 188], opacity: [0, 1, 1, 0], transition: { duration: 1.35, ease: "easeInOut" } },
      }}>
        <path d="M154 0H326" stroke="currentColor" strokeWidth="10" opacity=".18" />
        <path d="M154 0H326" stroke="#bcffea" strokeWidth="2" />
      </m.g>
      <m.g
        style={{ transformOrigin: "center" }}
        variants={{ play: { scale: [1, 1.16, 1], transition: { delay: 1.15, duration: 0.5 } } }}
      >
        <circle cx="285" cy="166" r="25" fill="currentColor" stroke="#0b2829" strokeWidth="4" />
        <Check x="271" y="152" size={28} color="#082c27" strokeWidth={3} />
      </m.g>
    </>
  );
}

export function ProjectTitle({ project }) {
  const split = project.title.lastIndexOf(project.emphasis);
  if (split < 0) return project.title;
  return (
    <span className="font-semibold tracking-[-0.045em]">
      {project.title.slice(0, split)}
      <em className="project-accent font-serif font-bold tracking-tight">
        {project.emphasis}
      </em>
      {project.title.slice(split + project.emphasis.length)}
    </span>
  );
}

export default function ProjectPreview({ slug }) {
  const reduced = useReducedMotion();
  const scan = slug === "eduverify";
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-2xl border sm:rounded-3xl ${
        scan ? "border-emerald-400/25 bg-[#061918] text-[#5ee7c4]" : "border-blue-400/25 bg-[#081328] text-[#78b6ff]"
      }`}
    >
      <div className="absolute inset-0 opacity-20 [background:radial-gradient(currentColor_1px,transparent_1px)_center/18px_18px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,currentColor,transparent_70%)] opacity-20 transition-opacity duration-500 group-hover:opacity-30 group-focus-within:opacity-30" />
      <m.svg
        viewBox="0 0 480 232"
        className="relative w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
        initial="idle"
        whileInView={reduced ? "idle" : "play"}
        viewport={{ amount: 0.5 }}
      >
        {scan ? <DocumentScan /> : <AgentChip />}
      </m.svg>
    </div>
  );
}
