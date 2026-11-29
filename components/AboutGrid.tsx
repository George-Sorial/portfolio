import Image from "next/image";
import { about } from "@/content/about";
import { asset } from "@/lib/asset";
import { Reveal } from "./Reveal";
import { Rich, Todo } from "./Todo";
import { Band, Dash, Eyebrow } from "./ui";

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="type-eyebrow border-b border-rule pb-3 font-sans text-ink">{children}</h3>;
}

export function AboutGrid() {
  const { portrait, education, skills } = about;
  return (
    <Band tone="white" id="about" labelledBy="about-title">
      <Eyebrow as="h2">
        <span id="about-title">About</span>
      </Eyebrow>
      <Reveal>
        <p className="mt-6 max-w-[980px] font-serif text-[clamp(28px,3.6vw,40px)] leading-[1.25] tracking-[-0.015em] text-navy-900">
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
              className="media-mono aspect-square w-full max-w-[240px] object-cover"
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

        <div className="space-y-16 lg:col-span-9">
          <section aria-labelledby="education-title">
            <ColumnTitle>
              <span id="education-title">Education</span>
            </ColumnTitle>
            <p className="mt-5 font-serif text-[24px] leading-[1.2] text-navy-900">{education.degree}</p>
            <p className="mt-1 text-[15px] text-ink-muted">{education.university}</p>
            <p className="tabular mt-1 font-mono text-[12px] text-ink-subtle">{education.year}</p>
            <p className="mt-6 text-[13px] font-semibold text-ink">Modules</p>
            <ul className="mt-2 grid gap-x-8 gap-y-1.5 md:grid-cols-2">
              {education.modules.map((m) => (
                <li key={m} className="flex gap-3 text-[15px] leading-[1.55] text-ink-muted">
                  <Dash />
                  {m}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="skills-title">
            <ColumnTitle>
              <span id="skills-title">Skills</span>
            </ColumnTitle>
            <div className="mt-2 grid gap-x-12 md:grid-cols-2">
              {skills.map((g) => (
                <div key={g.label} className="border-b border-rule py-6">
                  <h4 className="text-[15px] font-semibold text-ink">{g.label}</h4>
                  <ul className="mt-3 space-y-1.5">
                    {g.items.map((it) => {
                      const name = typeof it === "string" ? it : it.name;
                      const note = typeof it === "string" ? undefined : it.note;
                      return (
                        <li key={name} className="text-[14px] leading-[1.5] text-ink-muted">
                          {note ? (
                            <>
                              <span className="font-medium text-ink">{name}</span>
                              <span>: {note}</span>
                            </>
                          ) : (
                            name
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </Band>
  );
}
