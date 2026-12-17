import { CodeXml, Users } from "lucide-react";
import { achievements, certifications, projects } from "../data/portfolio";
import medal from "../assets/silver-medal.svg";
import Reveal from "../components/ui/Reveal";
import SectionHeading from "../components/ui/SectionHeading";
import Counter from "../components/ui/Counter";

const { award, activities } = achievements;
const icons = { hackathon: CodeXml, club: Users };
const stats = [
  { to: projects.length, label: "AI systems shipped" },
  { to: 2, label: "Competitions entered" },
  { to: certifications.length, label: "Certifications" },
  { to: 7.92, decimals: 2, label: "MCA SGPA so far" },
];

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
      <SectionHeading title="Achievements" sub="Competitions, hackathons and community." />

      <div className="grid gap-4 md:grid-cols-[0.95fr_1.05fr] md:gap-5">
        <Reveal className="md:row-span-2">
          <article
            className="group relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-accent/30 bg-card px-5 pb-8 text-center sm:pb-10"
            style={{ backgroundImage: "radial-gradient(ellipse at 50% 10%, rgb(var(--accent) / 0.24), transparent 75%)" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                background: "repeating-radial-gradient(circle at 50% 5rem, transparent 0 35px, rgb(var(--accent)) 36px, transparent 37px)",
                maskImage: "linear-gradient(black, transparent 70%)",
              }}
            />
            <img
              src={medal}
              alt="Silver medal"
              className="relative -mt-1 mb-5 h-40 origin-top object-contain object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-3 sm:h-48"
            />
            <div className="my-auto">
              <p className="text-sm font-medium text-muted">{award.event}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-tight lg:text-4xl">{award.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{award.detail}</p>
            </div>
          </article>
        </Reveal>

        {activities.map(({ type, title, role, detail }, i) => {
          const Icon = icons[type] ?? CodeXml;
          return (
            <Reveal key={title} delay={(i + 1) * 0.08}>
              <article className="flex h-full items-start gap-4 rounded-3xl border border-line bg-card/80 p-5 transition-colors hover:border-accent/40 sm:p-6 lg:gap-5 lg:p-7">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent lg:h-12 lg:w-12">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{role}</p>
                  <h3 className="mt-1.5 text-lg font-semibold tracking-tight lg:text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted lg:text-base">{detail}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.12}>
        <dl className="mt-8 grid grid-cols-2 gap-y-6 border-t border-line pt-8 text-center sm:mt-10 sm:pt-10 md:grid-cols-4">
          {stats.map(({ label, to, decimals }) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1.5 border-line px-2 even:border-l md:border-l md:first:border-0">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-3xl font-semibold tabular-nums tracking-tight text-fg sm:text-4xl">
                <Counter to={to} decimals={decimals} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
