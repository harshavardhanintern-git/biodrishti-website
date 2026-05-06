import Image from "next/image";
import { siteContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-16 pt-12 text-navy sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="scientific-field" aria-hidden="true" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" size="wide">
        <Reveal className="min-w-0">
          <div className="hero-copy">
            <Image
              src="/images/logo-color.png"
              alt="BioDrishti"
              width={220}
              height={173}
              className="mb-8 h-20 w-auto object-contain sm:h-24"
              priority
            />
            <p className="mb-5 max-w-[52ch] text-sm font-semibold uppercase tracking-[0.18em] text-teal">
              {siteContent.hero.missionLine}
            </p>
            <h1 className="max-w-full font-display text-[2.15rem] leading-[1.08] tracking-normal text-navy sm:text-[3.4rem] sm:leading-[1.04] lg:text-[4rem]">
              {siteContent.hero.headline}
            </h1>
            <p className="mt-6 text-[1.06rem] leading-8 text-navy/78 sm:text-lg">
              {siteContent.hero.subheadline}
            </p>
            <div className="mt-8">
              <Button href="#contact">{siteContent.hero.cta}</Button>
            </div>
          </div>
        </Reveal>

        <Reveal className="min-w-0" delay={0.08}>
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute inset-x-8 bottom-6 h-28 rounded-full bg-teal/8 blur-3xl" aria-hidden="true" />
            <div className="cinematic-logo-stage relative flex aspect-square items-center justify-center rounded-lg border border-navy/8 bg-soft p-8">
              <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 520 520" aria-hidden="true">
                <path className="research-line research-line-one" d="M78 356 C132 270, 184 258, 246 284 S363 290, 433 172" />
                <path className="research-line research-line-two" d="M93 189 C156 246, 213 182, 275 221 S365 271, 432 230" />
                <circle className="research-node" cx="95" cy="189" r="4" />
                <circle className="research-node" cx="246" cy="284" r="4" />
                <circle className="research-node" cx="432" cy="230" r="4" />
              </svg>
              <Image
                src="/images/hero-cover.png"
                alt="BioDrishti logo mark"
                width={640}
                height={640}
                className="relative z-10 h-full w-full object-contain"
                priority
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
