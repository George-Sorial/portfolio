import Image from "next/image";
import { about } from "@/content/about";
import { asset } from "@/lib/asset";
import { Reveal } from "./Reveal";
import { Rich, Todo } from "./Todo";
import { Band, Dash, Eyebrow } from "./ui";

export function AboutGrid() {
  const { portrait, education, skills } = about;
  return (
    <Band tone="white" id="about" labelledBy="about-title">
      <Eyebrow as="h2">
        <span id="about-title">About</span>
      </Eyebrow>
      <Reveal>
        <p className="mt-6 max-w-[980px] font-serif text-[clamp(22px,2.4vw,28px)] leading-[1.4] tracking-[-0.015em] text-navy-900">
          <Rich text={about.statement} />
        </p>
      </Reveal>

      <div className="mt-16 grid gap-12 border-t border-rule pt-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          {portrait.src ? (
            <Image
              src={asset(portrait.src)}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="240px"
              className="aspect-square w-full max-w-[240px] object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Portrait placeholder"
              className="flex aspect-square w-full max-w-[240px] items-center justify-center border border-dashed border-gold-700 bg-todo-bg"
            >
              <Todo>[TODO portrait]</Todo>
            </div>
          )}
        </div>

        <div className="space-y-12 lg:col-span-9">
          <section aria-labelledby="education-title" className="grid gap-4 md:grid-cols-[140px_1fr] md:gap-8">
            <h3 id="education-title" className="pt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-subtle">
              Education
            </h3>
            <div>
              <p className="font-serif text-[24px] leading-[1.2] text-navy-900">{education.degree}</p>
              <p className="mt-1 text-[15px] text-ink-muted">
                {education.university} · <span className="tabular font-mono text-[13px]">{education.year}</span>
              </p>
              <p className="mt-6 text-[13px] font-semibold text-ink">Key modules</p>
              <ul className="mt-2 grid gap-x-8 gap-y-1.5 md:grid-cols-2">
                {education.modules.map((m) => (
                  <li key={m} className="flex gap-3 text-[15px] leading-[1.55] text-ink-muted">
                    <Dash />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            aria-labelledby="skills-title"
            className="grid gap-4 border-t border-rule pt-12 md:grid-cols-[140px_1fr] md:gap-8"
          >
            <h3 id="skills-title" className="pt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-ink-subtle">
              Skills
            </h3>
            <ul className="space-y-4">
              {skills.map((g) => (
                <li key={g.label} className="flex gap-3 text-[15px] leading-[1.6] text-ink-muted">
                  <Dash />
                  <span>
                    <strong className="font-semibold text-ink">{g.label}:</strong> {g.items.join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Band>
  );
}
