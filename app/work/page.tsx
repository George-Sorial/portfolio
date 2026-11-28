import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Band, Eyebrow } from "@/components/ui";
import { sectionIntros } from "@/content/about";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies and coursework by George Sorial: robot learning, 3D perception, mechanical design and systems.",
  alternates: { canonical: "/work/" },
  openGraph: { url: "/work/" },
};

export default function WorkIndexPage() {
  const work = projects.filter((p) => !p.coursework);
  const coursework = projects.filter((p) => p.coursework);
  return (
    <>
      <header className="on-navy bg-navy-900 text-on-navy">
        <div className="container-page pt-14 pb-[72px] md:pt-20 md:pb-[96px]">
          <Eyebrow onNavy rule>
            Case studies
          </Eyebrow>
          <h1 className="mt-6 font-serif text-[clamp(44px,6vw,80px)] leading-[1] tracking-[-0.025em]">Work</h1>
          <p className="mt-6 max-w-[620px] font-serif text-[clamp(19px,1.9vw,22px)] italic leading-[1.45] text-on-navy-statement">
            {sectionIntros.workIndex}
          </p>
        </div>
      </header>

      <Band tone="white" labelledBy="projects-title">
        <SectionHeader eyebrow="Selected work" title="Projects" id="projects-title" />
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {work.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Band>

      {coursework.length > 0 && (
        <Band tone="stone" labelledBy="coursework-title">
          <SectionHeader eyebrow="QMUL" title="Coursework" id="coursework-title" />
          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {coursework.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </Band>
      )}
    </>
  );
}
