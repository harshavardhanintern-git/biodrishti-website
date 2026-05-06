"use client";

import { FormEvent, useState } from "react";
import { Mail } from "lucide-react";
import { siteContent } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");

    if (!endpoint) {
      setStatus("error");
      setError("The contact form endpoint is not configured yet. Please email biodrishti@gmail.com directly.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Form submission failed.");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError("We could not send your message right now. Please email biodrishti@gmail.com directly.");
    }
  }

  return (
    <Section id="contact" tone="soft">
      <Container className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr]" size="wide">
        <Reveal>
          <div>
            <h2 className="font-display text-[2.15rem] leading-tight text-navy sm:text-5xl">
              {siteContent.contact.heading}
            </h2>
            <p className="mt-6 max-w-[66ch] text-[1.06rem] leading-8 text-navy/78">
              {siteContent.contact.description}
            </p>

            <div className="mt-8 rounded-lg border border-light-teal/25 bg-white p-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-teal/8 text-teal">
                  <Mail aria-hidden="true" size={22} />
                </span>
                <div>
                  <p className="font-semibold text-navy">{siteContent.contact.direct}</p>
                  <a className="mt-1 inline-block font-semibold text-teal hover:text-light-teal" href={`mailto:${siteContent.contactEmail}`}>
                    {siteContent.contactEmail}
                  </a>
                </div>
              </div>
              <p className="mt-5 text-[0.98rem] leading-7 text-navy/72">{siteContent.contact.note}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form
            onSubmit={onSubmit}
            className="rounded-lg border border-light-teal/25 bg-white p-6 shadow-[0_20px_60px_rgba(13,27,42,0.07)] sm:p-8"
          >
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-semibold text-navy" htmlFor="name">
                Name
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder={siteContent.contact.fields.name}
                  className="min-h-12 rounded-[10px] border-2 border-navy bg-input-gray px-3 py-3 text-base font-normal text-navy outline-none transition placeholder:text-navy/45 focus:border-light-teal"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-navy" htmlFor="email">
                Email
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={siteContent.contact.fields.email}
                  className="min-h-12 rounded-[10px] border-2 border-navy bg-input-gray px-3 py-3 text-base font-normal text-navy outline-none transition placeholder:text-navy/45 focus:border-light-teal"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-navy" htmlFor="message">
                Message
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder={siteContent.contact.fields.message}
                  className="resize-y rounded-[10px] border-2 border-navy bg-input-gray px-3 py-3 text-base font-normal text-navy outline-none transition placeholder:text-navy/45 focus:border-light-teal"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" disabled={status === "loading"} className="disabled:cursor-not-allowed disabled:opacity-70">
                {status === "loading" ? "Sending..." : siteContent.contact.submit}
              </Button>
              <p className="min-h-6 text-sm font-semibold" aria-live="polite">
                {status === "success" && <span className="text-teal">{siteContent.contact.success}</span>}
                {status === "error" && <span className="text-navy">{error}</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </Container>
    </Section>
  );
}
