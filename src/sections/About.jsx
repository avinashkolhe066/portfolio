import { MapPin } from "lucide-react";
import { profile, education } from "../data/portfolio";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import NowBuilding from "../components/ui/NowBuilding";

// Content comes from the resume. Edit here to change the About section.
const lead =
  "Full-Stack Developer who specializes in building clean, scalable frontends with React. I design reusable component systems and connect them to REST APIs for fast, reliable user experiences.";
const second = "I also build AI-powered products, from RAG-based Q&A to LLM tool-calling.";

const focus = [
  ["Frontend", "Clean, scalable interfaces in React, built from reusable component systems."],
  ["Backend", "REST APIs with Node.js, Express and FastAPI, secured with JWT and kept live with Socket.IO."],
  ["AI products", "RAG-based Q&A, LLM tool-calling, and OCR and computer vision pipelines."],
];

const facts = [
  ["Based in", profile.location, null],
  ["Studying", `Master of Computer Applications, ${education[0].year}`, "Thakur Institute of Management Studies, University of Mumbai"],
  ["Recognition", "First Runner-Up, GenAI Competition at ICAIM", null],
  ["Languages", profile.languages.join(", "), null],
  ["Outside of code", profile.interests.join(", "), null],
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
      <SectionHeading title="About me" sub="Who I am and what I build." />

      <div className="grid gap-12 md:grid-cols-[1.35fr_1fr] md:gap-16">
        <div>
          <Reveal>
            <p className="text-xl font-medium leading-snug tracking-tight sm:text-3xl">{lead}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 leading-relaxed text-muted sm:mt-6 sm:text-lg sm:leading-relaxed">{second}</p>
          </Reveal>

          <Reveal delay={0.14} className="mt-10 sm:mt-12">
            <h3 className="mb-2 text-sm font-medium text-muted">What I focus on</h3>
            <dl className="divide-y divide-line border-y border-line">
              {focus.map(([name, text]) => (
                <div key={name} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-fg">{name}</dt>
                  <dd className="text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <NowBuilding />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <h3 className="mb-2 text-sm font-medium text-muted">Quick facts</h3>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map(([label, value, sub]) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4 sm:grid-cols-[7.5rem_1fr]">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="font-medium">
                  {label === "Based in" && <MapPin size={15} className="mr-1.5 inline -translate-y-px text-accent" />}
                  {value}
                  {sub && <span className="mt-1 block text-sm font-normal text-muted">{sub}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
