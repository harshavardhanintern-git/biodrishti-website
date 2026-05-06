import { siteContent } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function ProblemSection() {
  const [lead, structural, ...rest] = siteContent.problem.paragraphs;
  const storyBeats = [
    {
      label: "Confusion",
      text: "Students begin with ambition, but without early validation they can spend months inside questions that were never designed to become publishable research.",
    },
    {
      label: "Isolation",
      text: "At under-resourced institutions, research culture is often absent not because students lack ability, but because guidance and exposure are structurally unavailable.",
    },
    {
      label: "Realization",
      text: "The gap is institutional. BioDrishti exists to make rigorous mentorship visible, structured, and reachable.",
    },
  ];

  return (
    <Section id="about" tone="soft">
      <Container size="reading">
        <Reveal>
          <h2 className="font-display text-[2.15rem] leading-tight text-navy sm:text-5xl">
            {siteContent.problem.heading}
          </h2>
          <p className="mt-7 text-xl leading-9 text-navy/82">{lead}</p>
        </Reveal>
      </Container>

      <Container className="mt-12" size="wide">
        <Reveal delay={0.04}>
          <div className="student-story-card grid overflow-hidden rounded-lg border border-navy/10 bg-navy text-white shadow-[0_30px_90px_rgba(13,27,42,0.18)] lg:grid-cols-[0.9fr_1.1fr]">
            <div className="research-desk relative min-h-[320px] border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="paper paper-one">
                <span />
                <span />
                <span />
              </div>
              <div className="paper paper-two">
                <span />
                <span />
              </div>
              <div className="desk-path" aria-hidden="true" />
            </div>
            <div className="relative flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-light-teal">A student somewhere in India</p>
              <h3 className="mt-5 max-w-[13ch] font-display text-[2.35rem] leading-[1.05] text-white sm:text-[3.2rem]">
                Intelligence is not the scarce resource.
              </h3>
              <p className="mt-6 max-w-[60ch] text-[1.04rem] leading-8 text-white/75">
                A capable student opens a notebook, starts with a question, and tries to build research without ever seeing what a well-designed study looks like. The ambition is real. The barrier is invisible.
              </p>
              <p className="mt-5 max-w-[60ch] border-l-2 border-gold pl-5 text-[1.02rem] leading-8 text-white/78">
                BioDrishti exists for that moment — before months are lost, before confidence fades, before potential is mistaken for lack of preparation.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-10 grid gap-8 lg:grid-cols-[0.82fr_1.18fr]" size="default">
        <Reveal delay={0.04}>
          <aside className="rounded-lg border-l-4 border-gold bg-white p-6 shadow-[0_18px_45px_rgba(13,27,42,0.05)]">
            <p className="font-display text-2xl leading-snug text-navy">{structural}</p>
            <div className="mt-8 space-y-5">
              {storyBeats.map((beat) => (
                <div key={beat.label} className="border-t border-navy/10 pt-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{beat.label}</p>
                  <p className="mt-2 text-[0.98rem] leading-7 text-navy/74">{beat.text}</p>
                </div>
              ))}
            </div>
          </aside>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="editorial-copy rounded-lg bg-white p-6 sm:p-8">
            {rest.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
