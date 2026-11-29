import Link from "next/link";
import type { Project } from "@/content/projects";
import { Media } from "./Media";
import { Rich } from "./Todo";
import { Pill, Tags } from "./ui";

export function ProjectCard({
  project,
  headingLevel = "h3",
  featuredCard = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
  /** The featured project shown as a plain card while a filter is active. */
  featuredCard?: boolean;
}) {
  const H = headingLevel;
  return (
    <article
      data-category={project.category}
      data-featured-card={featuredCard || undefined}
      className="group relative border-t border-navy-900 pt-5">
      {project.media && (
        <Media media={project.media} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
      )}
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <p className="type-eyebrow text-gold-700">{project.domain}</p>
        <p className="tabular font-mono text-[12px] text-ink-subtle">
          <Rich text={project.year} />
        </p>
      </div>
      <H className="mt-3 font-serif text-[24px] leading-[1.2] tracking-[-0.01em] text-navy-900 transition-colors duration-200 ease-out group-hover:text-gold-700">
        {/* The whole card is clickable via the stretched link. */}
        <Link href={`/work/${project.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none">
          {project.title}
        </Link>
      </H>
      <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
        <Rich text={project.description} />
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {project.status === "In progress" && <Pill>In progress</Pill>}
        <Tags tags={project.tags} />
      </div>
    </article>
  );
}
