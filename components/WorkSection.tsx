import { getFeaturedProject, getGridProjects } from "@/content/projects";
import { FeaturedProject } from "./FeaturedProject";
import { FilterableWork } from "./FilterTabs";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { ArrowLink, Band } from "./ui";

export function WorkSection() {
  const featured = getFeaturedProject();
  const grid = getGridProjects();
  return (
    <Band tone="white" id="work" labelledBy="work-title">
      <FilterableWork
        header={<SectionHeader eyebrow="Selected work" title="Projects" id="work-title" />}
        featured={
          <Reveal>
            <FeaturedProject project={featured} />
          </Reveal>
        }
      >
        <ProjectCard key={featured.slug} project={featured} featuredCard />
        {grid.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </FilterableWork>
      <div className="mt-16 border-t border-rule pt-8">
        <ArrowLink href="/work/">All case studies, including coursework</ArrowLink>
      </div>
    </Band>
  );
}
