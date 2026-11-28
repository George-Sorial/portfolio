import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { site } from "@/content/about";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { stripTodo } from "@/lib/todo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = stripTodo(project.summary) || stripTodo(project.description);
  const url = `/work/${project.slug}/`;
  return {
    title: project.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.title} — ${site.name}`,
      description,
    },
    twitter: { title: `${project.title} — ${site.name}`, description },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  let body: React.ReactNode = null;
  if (project.mdx) {
    const { default: Body } = await import(`@/content/case-studies/${project.slug}.mdx`);
    body = <Body />;
  }

  const { prev, next } = getAdjacentProjects(project.slug);
  return <CaseStudyPage project={project} prev={prev} next={next} body={body} />;
}
