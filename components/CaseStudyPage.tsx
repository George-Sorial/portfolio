import Link from "next/link";
import type { Project } from "@/content/projects";
import { GlancePanel, textRow, type FactRow } from "./GlancePanel";
import { KeyFigures } from "./KeyFigures";
import { Media } from "./Media";
import { Reveal } from "./Reveal";
import { Rich } from "./Todo";
import { Dash, Eyebrow, Pill, Tags } from "./ui";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-t border-rule pt-10 lg:grid-cols-12 lg:gap-8">
      <h2 id={id} className="font-serif text-[28px] leading-[1.15] tracking-[-0.01em] text-navy-900 lg:col-span-4">
        {title}
      </h2>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="max-w-[720px] space-y-4 text-[16px] leading-[1.65] text-ink-muted">
      {items.map((t) => (
        <p key={t}>
          <Rich text={t} />
        </p>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[720px] space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-[16px] leading-[1.6] text-ink-muted">
          <Dash />
          <span>
            <Rich text={b} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function ProjectLinks({ links }: { links: NonNullable<Project["links"]> }) {
  const items = [
    { key: "github", label: "GitHub", href: links.github },
    { key: "paper", label: "Paper", href: links.paper },
    { key: "demo", label: "Demo", href: links.demo },
  ].filter((l): l is { key: string; label: string; href: string } => !!l.href);
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-3" aria-label="Project links">
      {items.map((l) => (
        <li key={l.key}>
          <a
            href={l.href}
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 border border-navy-900 px-6 text-[15px] font-medium text-navy-900 transition-colors duration-200 ease-out hover:bg-navy-900 hover:text-white"
          >
            {l.label} <span aria-hidden>↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyPage({
  project,
  prev,
  next,
  body,
}: {
  project: Project;
  prev?: Project;
  next?: Project;
  /** Optional MDX body, rendered between Approach and Results. */
  body?: React.ReactNode;
}) {
  const categoryLabel = project.category === "hardware" ? "Hardware" : "Software";
  const facts: FactRow[] = [
    textRow("Role", project.facts.role),
    textRow("Year", project.year),
    textRow("Team", project.facts.team),
    { label: "Stack", value: <Rich text={project.facts.stack.join(" · ")} /> },
    textRow("Status", project.status),
  ];
  const { caseStudy: cs } = project;
  const hasResults = !!cs.results.figures?.length || cs.results.text.length > 0;
  const hasLinks = !!project.links && Object.values(project.links).some(Boolean);

  return (
    <article>
      {/* Navy header band */}
      <header className="on-navy bg-navy-900 text-on-navy">
        <div className="container-page grid gap-12 pt-10 pb-[72px] md:pb-[96px] lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[13px] text-on-navy-muted">
                <li>
                  <Link href="/" className="hover:text-on-navy hover:underline underline-offset-4">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/work/" className="hover:text-on-navy hover:underline underline-offset-4">
                    Work
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-on-navy">
                  {project.title}
                </li>
              </ol>
            </nav>
            <div className="mt-12 flex flex-wrap items-center gap-3">
              <Eyebrow onNavy rule>
                {categoryLabel} · {project.domain} ·{" "}
                <Rich text={project.year} />
              </Eyebrow>
              {project.status === "In progress" && (
                <Pill onNavy>In progress</Pill>
              )}
            </div>
            <h1 className="mt-6 font-serif text-[clamp(40px,5.6vw,72px)] leading-[1.02] tracking-[-0.025em] text-on-navy">
              {project.title}
            </h1>
            <p className="mt-6 max-w-[620px] font-serif text-[clamp(19px,1.9vw,22px)] italic leading-[1.45] text-on-navy-statement">
              <Rich text={project.summary} />
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
            <GlancePanel title="Project facts" id="facts-title" rows={facts} />
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="bg-surface band-y">
        <div className="container-page">
          {project.media && <Media media={project.media} priority natural sizes="(min-width: 1240px) 1240px, 100vw" />}
          {project.tags.length > 0 && <Tags tags={project.tags} className="mt-6" />}

          <div className="mt-16 space-y-16">
            <Reveal>
              <Section id="problem" title="Problem">
                <Paragraphs items={cs.problem} />
              </Section>
            </Reveal>
            <Reveal>
              <Section id="approach" title="Approach">
                <Paragraphs items={cs.approach} />
                {project.role && (
                  <div className="mt-10">
                    <h3 className="type-eyebrow font-sans text-ink">My role · {project.role.title}</h3>
                    <div className="mt-4">
                      <Bullets items={project.role.bullets} />
                    </div>
                  </div>
                )}
              </Section>
            </Reveal>
            {body && (
              <Reveal>
                <Section id="write-up" title="Write-up">
                  <div className="prose-note max-w-[720px]">{body}</div>
                </Section>
              </Reveal>
            )}
            {hasResults && (
              <Reveal>
                <Section id="results" title="Results">
                  {cs.results.figures && cs.results.figures.length > 0 && (
                    <KeyFigures figures={cs.results.figures} size="lg" className="mb-8" />
                  )}
                  <Paragraphs items={cs.results.text} />
                </Section>
              </Reveal>
            )}
            <Reveal>
              <Section id="next" title="What I’d do next">
                <Bullets items={cs.next} />
              </Section>
            </Reveal>
          </div>

          {hasLinks && (
            <div className="mt-16 border-t border-rule pt-10">
              <ProjectLinks links={project.links!} />
            </div>
          )}
        </div>
      </div>

      {/* Prev / next */}
      {(prev || next) && (
        <nav aria-label="More projects" className="bg-stone-100">
          <div className="container-page grid sm:grid-cols-2">
            {prev && (
              <Link
                href={`/work/${prev.slug}/`}
                className="group flex flex-col gap-3 border-b border-rule py-10 sm:border-r sm:border-b-0 sm:pr-8"
              >
                <span className="type-eyebrow text-gold-700">← Previous</span>
                <span className="font-serif text-[24px] leading-[1.2] text-navy-900 transition-colors duration-200 group-hover:text-gold-700">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`/work/${next.slug}/`}
                className="group flex flex-col gap-3 py-10 sm:items-end sm:pl-8 sm:text-right"
              >
                <span className="type-eyebrow text-gold-700">Next →</span>
                <span className="font-serif text-[24px] leading-[1.2] text-navy-900 transition-colors duration-200 group-hover:text-gold-700">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  );
}
