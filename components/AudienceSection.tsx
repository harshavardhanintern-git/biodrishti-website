import { siteContent } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function AudienceSection() {
  return (
    <Section id="audience" tone="soft">
      <Container>
        <Reveal>
          <h2 className="max-w-[900px] font-display text-[2.15rem] leading-tight text-navy sm:text-5xl">
            {siteContent.audience.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.audience.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.04}>
              <Card className="flex h-full flex-col bg-white">
                <h3 className="font-display text-[1.6rem] leading-tight text-navy">{item.title}</h3>
                <p className="mt-4 text-[1rem] leading-7 text-navy/76">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
