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
  const { portrait, education, capabilities } = about;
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

      <div className="mt-16 grid gap-12 border-t border-rule pt-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="md:col-span-2 lg:col-span-4">
          {portrait.src ? (
            <Image
              src={asset(portrait.src)}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="media-mono aspect-[4/5] w-full max-w-[420px] object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label="Portrait placeholder"
              className="flex aspect-[4/5] w-full max-w-[420px] items-center justify-center border border-dashed border-gold-700 bg-todo-bg"
            >
              <Todo>[TODO portrait: /public/images/portrait.webp]</Todo>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <ColumnTitle>Education</ColumnTitle>
          <p className="mt-5 font-serif text-[24px] leading-[1.2] text-navy-900">{education.degree}</p>
          <p className="mt-1 text-[15px] text-ink-muted">{education.university}</p>
          <p className="mt-1 font-mono text-[12px] text-ink-subtle tabular">{education.year}</p>
          <p className="mt-6 text-[13px] font-semibold text-ink">Modules</p>
          <ul className="mt-2 space-y-1.5">
            {education.modules.map((m) => (
              <li key={m} className="flex gap-3 text-[15px] leading-[1.55] text-ink-muted">
                <Dash />
                {m}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <ColumnTitle>Capabilities</ColumnTitle>
          <dl className="mt-1">
            {capabilities.map((c) => (
              <div key={c.label} className="border-b border-rule py-4 last:border-b-0">
                <dt className="text-[15px] font-semibold text-ink">{c.label}</dt>
                <dd className="mt-1 text-[15px] leading-[1.55] text-ink-muted">{c.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Band>
  );
}
