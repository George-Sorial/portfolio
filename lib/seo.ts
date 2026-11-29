import { about, contact, site } from "@/content/about";
import { experience, toPublic } from "@/content/experience";
import { hasTodo, stripTodo } from "@/lib/todo";

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/**
 * Person JSON-LD. Built only from public data: stealth roles are passed
 * through `toPublic()` and skipped, so a stealth employer can never leak here.
 */
export function personJsonLd() {
  const publicRoles = experience.map(toPublic).filter((e) => !e.stealth);
  const memberOf = publicRoles
    .filter((e) => e.org && !hasTodo(e.org))
    .map((e) => ({
      "@type": "Organization",
      name: e.org,
      ...(e.orgUrl && !hasTodo(e.orgUrl) ? { url: e.orgUrl } : {}),
    }));

  const sameAs = [contact.github, contact.linkedin].filter((u) => u && !hasTodo(u));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: absoluteUrl("/"),
    image: absoluteUrl(site.ogImage),
    jobTitle: "Robotics engineer",
    description: stripTodo(site.description),
    email: `mailto:${contact.email}`,
    address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "GB" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: about.education.university,
    },
    knowsAbout: ["Robotics", "Reinforcement learning", "3D computer vision", "Distributed systems", "ROS 2"],
    ...(memberOf.length ? { memberOf } : {}),
    sameAs,
  };
}
