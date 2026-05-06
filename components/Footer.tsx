import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { siteContent } from "@/lib/content";
import { navLinks } from "@/lib/nav";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="footer-depth relative overflow-hidden bg-navy py-12 text-white">
      <Container className="grid gap-10 md:grid-cols-[1.25fr_0.7fr_0.85fr]" size="wide">
        <div>
          <Image
            src="/images/logo-white.png"
            alt="BioDrishti"
            width={156}
            height={123}
            className="h-14 w-auto object-contain"
          />
          <p className="mt-5 max-w-[44ch] text-[0.98rem] leading-7 text-white/74">{siteContent.footer.description}</p>
          <p className="mt-4 font-display text-xl leading-snug text-white">{siteContent.footer.tagline}</p>
        </div>

        <div>
          <h3 className="font-display text-2xl text-white">Quick Links</h3>
          <div className="mt-4 grid gap-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-semibold text-white/72 transition hover:text-light-teal">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl text-white">Connect With Us</h3>
          <div className="mt-4 grid gap-3 text-sm font-semibold text-white/72">
            <a
              href={siteContent.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-md border border-white/10 bg-white/[0.04] p-4 transition hover:border-light-teal/50 hover:bg-white/[0.07]"
            >
              <span className="block text-xs uppercase tracking-[0.18em] text-light-teal">Institutional Presence</span>
              <span className="mt-2 flex items-center gap-2 font-display text-xl text-white">
                BioDrishti on LinkedIn
                <ExternalLink aria-hidden="true" size={16} className="text-light-teal transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="mt-2 block text-white/64 transition group-hover:text-white/78">
                Follow updates from the BioDrishti research mentorship community.
              </span>
            </a>
            <span>{siteContent.domain}</span>
          </div>
        </div>
      </Container>
      <Container className="mt-10 border-t border-white/10 pt-6" size="wide">
        <p className="text-sm text-white/62">{siteContent.footer.copyright}</p>
      </Container>
    </footer>
  );
}
