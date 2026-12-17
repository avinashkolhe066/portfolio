import {
  Sparkles, Search, Brain, Eye, ScanText, Database, Network, Binary, Boxes, Lock, Plug, FlaskConical,
  Webhook, ShieldCheck, KeyRound, Building2, Zap, Timer, Gauge, ListTree, Workflow, Radio,
  ClipboardCheck, Bug, Repeat, RefreshCw, Layers,
} from "lucide-react";
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiPython, SiFastapi, SiJavascript, SiGit,
  SiSocketdotio, SiStripe, SiOllama, SiGooglegemini, SiGithub, SiHtml5, SiTailwindcss,
  SiJsonwebtokens, SiMysql, SiPostman, SiGithubcopilot, SiClaude,
} from "react-icons/si";
import { RiOpenaiFill } from "react-icons/ri";
import { VscVscode } from "react-icons/vsc";
import { FaCss3Alt, FaJava } from "react-icons/fa";

// The first matching pattern determines the icon.
const rules = [
  [/github copilot/i, SiGithubcopilot],
  [/github/i, SiGithub],
  [/html/i, SiHtml5, "#e85b39"],
  [/tailwind/i, SiTailwindcss, "#38bdf8"],
  [/css/i, FaCss3Alt, "#3089cc"],
  [/jwt/i, SiJsonwebtokens, "#d63aff"],
  [/mysql/i, SiMysql, "#5598bc"],
  [/openai/i, RiOpenaiFill],
  [/postman/i, SiPostman, "#ff6c37"],
  [/vs code/i, VscVscode, "#218cd9"],
  [/claude/i, SiClaude, "#da7957"],
  [/mongodb/i, SiMongodb, "#47a248"],
  [/express/i, SiExpress],
  [/react/i, SiReact, "#61dafb"],
  [/node/i, SiNodedotjs, "#68a64a"],
  [/fastapi/i, SiFastapi, "#12b3a1"],
  [/python/i, SiPython, "#468ac1"],
  [/javascript/i, SiJavascript, "#f7df1e"],
  [/\bjava\b/i, FaJava, "#e76f00"],
  [/\bsql\b/i, Database],
  [/\bgit\b|version control/i, SiGit, "#f05032"],
  [/socket/i, SiSocketdotio],
  [/stripe/i, SiStripe, "#807bff"],
  [/ollama/i, SiOllama],
  [/gemini/i, SiGooglegemini, "#9487eb"],
  [/trocr|\bocr\b/i, ScanText],
  [/dinov2|computer vision/i, Eye],
  [/chroma/i, Database],
  [/vector/i, Network],
  [/\brag\b|retrieval|semantic/i, Search],
  [/llm/i, Brain],
  [/prompt/i, Sparkles],
  [/\bdsa\b/i, Binary],
  [/\boop\b/i, Boxes],
  [/secure api/i, Lock],
  [/api integration/i, Plug],
  [/api testing|unit testing/i, FlaskConical],
  [/integration testing/i, ClipboardCheck],
  [/restful|rest api/i, Webhook],
  [/authentication/i, ShieldCheck],
  [/rbac/i, KeyRound],
  [/multi-tenant/i, Building2],
  [/event-driven/i, Zap],
  [/asynchronous/i, Timer],
  [/database design/i, Database],
  [/query/i, Gauge],
  [/indexing/i, ListTree],
  [/modell?ing/i, Workflow],
  [/real-time/i, Radio],
  [/debug/i, Bug],
  [/agile/i, Repeat],
  [/sdlc/i, RefreshCw],
  [/mern/i, Layers],
];

export function TechIcon({ name, fallback = Sparkles, ...props }) {
  const match = rules.find(([re]) => re.test(name));
  const Icon = match?.[1] ?? fallback;
  return <Icon color={match?.[2]} {...props} />;
}

export default function TechChip({ name, className = "", style }) {
  const match = rules.find(([re]) => re.test(name));
  const Icon = match?.[1] ?? Sparkles;
  const brand = match?.[2];
  return (
    <span
      className={`inline-flex items-center gap-3 rounded-2xl border border-line bg-bg/50 py-2 pl-2 pr-4 text-sm font-medium text-fg backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-[var(--glow)] hover:shadow-[0_12px_28px_-12px_var(--glow)] sm:text-base ${className}`}
      style={{ ...style, "--glow": brand || "rgb(var(--accent))" }}
    >
      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
        style={{ background: brand ? `${brand}22` : "rgb(var(--accent) / 0.14)" }}
      >
        <Icon size={20} color={brand} className={brand ? "" : "text-accent"} aria-hidden="true" />
      </span>
      {name}
    </span>
  );
}
