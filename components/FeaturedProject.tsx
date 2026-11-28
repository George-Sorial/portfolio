import Link from "next/link";
import type { Project } from "@/content/projects";
import { KeyFigures } from "./KeyFigures";
import { Media } from "./Media";
import { Rich } from "./Todo";
import { ArrowLink, Dash, Pill } from "./ui";

export function FeaturedProject({ project }: { project: Project }) {
  const href = `/work/${project.slug}/`;
  const categoryLabel = project.category === "hardware" ? "Hardware" : "Software";
  return (
    <article aria-labelledby="featured-title" className="group grid bg-stone-100 lg:grid-cols-2">
      {project.media && (
        <div className="lg:p-10 lg:pr-0 xl:p-12 xl:pr-0">
          <Media media={project.media} className="lg:sticky lg:top-[112px]" />
        </div>
      )}
      <div className="flex flex-col p-7 sm:p-10 xl:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <p className="type-eyebrow text-gold-700">
            Featured · {categoryLabel} · <Rich text={project.year} />
          </p>
          {project.status === "In progress" && <Pill>In progress</Pill>}
        </div>
        <h3
          id="featured-title"
          className="mt-4 font-serif text-[clamp(28px,3vw,38px)] leading-[1.12] tracking-[-0.015em] text-navy-900"
        >
          <Link href={href} className="transition-colors duration-200 ease-out hover:text-gold-700">
            {project.title}
          </Link>
        </h3>
        <p className="mt-4 text-[16px] leading-[1.65] text-ink-muted">
          <Rich text={project.summary} />
        </p>

        {project.keyFigures && <KeyFigures figures={project.keyFigures} className="mt-8" />}

        {project.role && (
          <div className="mt-8">
            <h4 className="type-eyebrow font-sans text-ink">My role · {project.role.title}</h4>
            <ul className="mt-3 space-y-2">
              {project.role.bullets.slice(0, 4).map((b) => (
                <li key={b} className="flex gap-3 text-[15px] leading-[1.55] text-ink-muted">
                  <Dash />
                  <span>
                    <Rich text={b} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-9">
          <ArrowLink href={href}>
            Read case study<span className="sr-only">: {project.title}</span>
          </ArrowLink>
        </div>
      </div>
    </article>
  );
}
