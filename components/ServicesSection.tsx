import { ClipboardCheck, FileSearch, Microscope, UsersRound } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const icons = {
  search: FileSearch,
  microscope: Microscope,
  file: ClipboardCheck,
  users: UsersRound,
};

export function ServicesSection() {
  return (
    <Section id="services">
      <Container>
        <Reveal>
          <div className="max-w-[820px]">
            <h2 className="font-display text-[2.15rem] leading-tight text-navy sm:text-5xl">
              {siteContent.services.heading}
            </h2>
            <p className="mt-5 max-w-[66ch] text-[1.05rem] leading-8 text-navy/74">
              BioDrishti turns early uncertainty into a disciplined research path: not open-ended advice, but structured guidance toward work that can stand up to scientific review.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <div className="mt-10 rounded-lg border border-light-teal/25 bg-soft p-5 sm:p-7">
            <h3 className="font-display text-3xl text-navy">{siteContent.services.pathwayHeading}</h3>
            <div className="mt-7 grid gap-3 md:grid-cols-5">
              {siteContent.services.pathway.map((stage, index) => (
                <div key={stage} className="pathway-step relative rounded-md border border-teal/20 bg-white p-4">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-teal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 font-display text-xl leading-tight text-navy">{stage}</p>
                  <span className="pathway-glow" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {siteContent.services.items.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.title} delay={index * 0.04}>
                <Card className="h-full">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-md bg-teal/8 text-teal">
                    <Icon aria-hidden="true" size={24} strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display text-[1.65rem] leading-tight text-navy">{service.title}</h3>
                  <p className="mt-4 text-[1rem] leading-7 text-navy/76">{service.description}</p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
