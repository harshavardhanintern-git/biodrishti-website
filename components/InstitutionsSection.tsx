import { CheckCircle2 } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function InstitutionsSection() {
  return (
    <Section id="institutions" className="institution-section" tone="navy">
      <Container className="relative" size="wide">
        <Reveal>
          <div className="institution-intro grid max-w-[1120px] gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-9">
            <h2 className="max-w-[720px] font-display text-[2.15rem] leading-tight text-white sm:text-5xl">
              {siteContent.institutions.heading}
            </h2>
            <div className="institution-copy editorial-copy max-w-[640px] text-white/78">
              {siteContent.institutions.problem.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="institution-connector mt-5 sm:mt-6 lg:mt-7" aria-hidden="true" />

        <div className="mt-5 grid gap-6 sm:mt-6 lg:mt-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <Reveal delay={0.04}>
            <div>
              <h3 className="font-display text-3xl text-white">{siteContent.institutions.offeringsHeading}</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {siteContent.institutions.offerings.map((offering) => (
                  <Card key={offering.title} className="border-white/10 bg-white/[0.04] text-white shadow-none hover:border-light-teal/60 hover:bg-white/[0.06]">
                    <h4 className="font-display text-2xl leading-tight text-white">{offering.title}</h4>
                    <p className="mt-3 text-[0.98rem] leading-7 text-white/72">{offering.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="rounded-lg border border-light-teal/30 bg-white p-6 text-navy sm:p-8">
              <h3 className="font-display text-3xl text-navy">{siteContent.institutions.outcomesHeading}</h3>
              <p className="mt-4 leading-7 text-navy/76">{siteContent.institutions.outcomesIntro}</p>
              <ul className="mt-5 space-y-3">
                {siteContent.institutions.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-[0.98rem] leading-6 text-navy/78">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 shrink-0 text-teal" size={18} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <h3 className="font-display text-3xl text-white">{siteContent.institutions.whyHeading}</h3>
            <p className="mt-4 max-w-[78ch] text-[1.02rem] leading-8 text-white/76">{siteContent.institutions.why}</p>
            <p className="mt-6 max-w-[78ch] text-[1.02rem] leading-8 text-white/76">{siteContent.institutions.cta}</p>
            <div className="mt-6">
              <Button href="#contact">{siteContent.hero.cta}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
