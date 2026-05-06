import { siteContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function TeamSection() {
  return (
    <Section id="team">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" size="wide">
        <Reveal>
          <div>
            <h2 className="font-display text-[2.15rem] leading-tight text-navy sm:text-5xl">
              {siteContent.team.heading}
            </h2>
            <p className="mt-6 text-[1.06rem] leading-8 text-navy/78">{siteContent.team.description}</p>
            <p className="mt-6 border-l-4 border-gold pl-5 text-[1.02rem] leading-8 text-navy/78">
              {siteContent.team.trackRecord}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="domain-ecosystem rounded-lg border border-light-teal/25 bg-soft p-6 sm:p-8">
            <h3 className="font-display text-3xl text-navy">Domains We Cover</h3>
            <p className="mt-3 max-w-[58ch] text-[0.98rem] leading-7 text-navy/70">
              The work spans connected life-sciences disciplines, reflecting the way modern research questions move across methods, organisms, data, and clinical context.
            </p>
            <div className="domain-network mt-7 flex flex-wrap gap-2.5">
              {siteContent.team.domains.map((domain) => (
                <span
                  key={domain}
                  className="domain-node rounded-full border border-teal/18 bg-white px-3.5 py-2 text-sm font-semibold text-navy/76"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
