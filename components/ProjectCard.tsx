import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { asset } from "@/lib/asset";
import { Rich } from "./Todo";
import { Pill, Tags } from "./ui";

/** Small, fixed-size thumbnail that grows on hover; animated sources start from a still poster. */
function Thumb({ media }: { media: NonNullable<Project["media"]> }) {
  if (media.type !== "image") return null;
  const still = media.poster ?? media.src;
  return (
    <div className="relative aspect-[16/10] w-24 shrink-0 overflow-hidden bg-navy-900 transition-[width] duration-300 ease-out sm:w-32 md:group-hover:w-60 md:group-focus-within:w-60">
      <Image
        src={asset(still)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes="(min-width: 768px) 240px, 128px"
        className="h-full w-full object-cover"
      />
      {media.poster && (
        <Image
          src={asset(media.src)}
          alt=""
          aria-hidden
          width={media.width}
          height={media.height}
          sizes="240px"
          className="absolute inset-0 hidden h-full w-full object-cover md:group-hover:block md:group-focus-within:block"
        />
      )}
    </div>
  );
}

/** One row of the project list. */
export function ProjectCard({
  project,
  headingLevel = "h3",
  featuredCard = false,
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
  /** The featured project shown as a plain row while a filter is active. */
  featuredCard?: boolean;
}) {
  const H = headingLevel;
  return (
    <article
      data-category={project.category}
      data-featured-card={featuredCard || undefined}
      className="group relative -mx-4 border-b border-rule px-4 py-5 transition-colors duration-200 ease-out hover:bg-stone-100 focus-within:bg-stone-100"
    >
      <div className="flex items-start gap-4 md:grid md:grid-cols-[32px_auto_minmax(0,1fr)_150px_48px_20px] md:gap-x-6">
        <p aria-hidden className="row-index hidden pt-1 font-mono text-[12px] text-ink-subtle md:block" />
        {project.media && <Thumb media={project.media} />}
        <div className="min-w-0 flex-1">
          <H className="font-serif text-[22px] leading-[1.2] tracking-[-0.01em] text-navy-900 transition-colors duration-200 ease-out group-hover:text-gold-700 md:text-[24px]">
            {/* The whole row is clickable via the stretched link. */}
            <Link href={`/work/${project.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none">
              {project.title}
            </Link>
          </H>
          <p className="mt-1.5 text-[15px] leading-[1.55] text-ink-muted">
            <Rich text={project.description} />
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] md:hidden">
            <span className="type-eyebrow text-gold-700">{project.domain}</span>
            <span className="tabular font-mono text-ink-subtle">
              <Rich text={project.year} />
            </span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {project.status === "In progress" && <Pill>In progress</Pill>}
            <Tags tags={project.tags} />
          </div>
        </div>
        <p className="type-eyebrow hidden pt-1 text-gold-700 md:block">{project.domain}</p>
        <p className="tabular hidden pt-1 font-mono text-[12px] text-ink-subtle md:block">
          <Rich text={project.year} />
        </p>
        <span
          aria-hidden
          className="hidden pt-0.5 text-[18px] text-navy-900 transition-transform duration-200 ease-out group-hover:translate-x-1 md:block"
        >
          →
        </span>
      </div>
    </article>
  );
}
