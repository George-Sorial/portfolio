import { sectionIntros } from "@/content/about";
import { getExperienceGroups } from "@/content/experience";
import { PositionPanel } from "./PositionPanel";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { Band } from "./ui";

export function ExperienceSection() {
  const groups = getExperienceGroups();
  return (
    <Band tone="stone" id="experience" labelledBy="experience-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[112px]">
            <SectionHeader
              eyebrow="Experience"
              title="Roles & leadership"
              id="experience-title"
              intro={sectionIntros.experience}
            />
          </div>
        </div>
        <div className="space-y-12 lg:col-span-8">
          {groups.map((g) => (
            <section key={g.group} aria-label={g.label}>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle">{g.label}</p>
              <div className="space-y-6">
                {g.items.map((e, i) => (
                  <Reveal key={`${e.role}-${i}`}>
                    <PositionPanel entry={e} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </Band>
  );
}
