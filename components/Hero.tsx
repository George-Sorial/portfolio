import { atAGlance, hero } from "@/content/about";
import { GlancePanel, textRow } from "./GlancePanel";
import { Button, Eyebrow } from "./ui";

/** The navy "cover page". Not animated, so it paints immediately. */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-navy bg-navy-900 text-on-navy">
      <div className="container-page grid gap-14 pt-14 pb-[72px] md:pt-20 md:pb-[112px] lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <Eyebrow onNavy rule>
            {hero.eyebrow}
          </Eyebrow>
          <h1 id="hero-title" className="type-h1 mt-8 text-on-navy">
            {hero.firstName}
            <br />
            {hero.lastName}
          </h1>
          <p className="mt-8 max-w-[560px] font-serif text-[clamp(21px,2.2vw,26px)] italic leading-[1.4] text-on-navy-statement">
            {hero.statement}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href} variant="solid">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9">
          <GlancePanel id="glance-title" rows={atAGlance.map((g) => textRow(g.label, g.value, g.href))} />
        </div>
      </div>
    </section>
  );
}
