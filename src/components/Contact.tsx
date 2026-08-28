"use client";

import { Mail, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { contact } from "@/data/contact";
import { feedback } from "@/data/about";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";

const headline = ["Let's build", "something that", "actually ships."];

const links = [
  {
    key: "email",
    label: "Email",
    value: contact.email,
    href: contact.email ? `mailto:${contact.email}` : undefined,
    icon: Mail,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    value: "in/kavya-raval1306",
    href: contact.linkedin || undefined,
    icon: LinkedinIcon,
  },
  {
    key: "github",
    label: "GitHub",
    value: "kavyaraval543-gif",
    href: contact.github || undefined,
    icon: GithubIcon,
  },
].filter((l) => l.href);

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <Container>
        <div className="label mb-6 flex items-center gap-3 text-[11px] text-ink-faint">
          <span className="h-px w-6 bg-ink/25" />
          Contact
        </div>

        <h2 className="font-display text-[11vw] italic leading-[0.98] tracking-tight text-ink sm:text-[7vw] md:text-[5.5vw] lg:text-[4.6vw]">
          {headline.map((line, i) => (
            <Reveal key={line} delay={i * 0.1} y={30}>
              <span className={i === headline.length - 1 ? "block text-rust" : "block"}>
                {line}
              </span>
            </Reveal>
          ))}
        </h2>

        <Reveal delay={0.35}>
          <p className="label mt-8 text-[12px] text-ink-muted">
            Product · Technical PM · Data · AI
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {links[0]?.href ? (
              <Button href={links[0].href} external icon={<ArrowRight className="h-4 w-4" />}>
                Get in touch
              </Button>
            ) : null}
          </div>
        </Reveal>

        <div className="mt-16 grid gap-3 sm:grid-cols-3">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <Reveal key={l.key} delay={0.1 + i * 0.06}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="open ↗"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-line bg-paper-deep/40 p-5 transition-colors duration-300 hover:border-ink/30"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink-muted transition-colors duration-300 group-hover:border-rust group-hover:text-rust">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="label text-[10px] text-ink-faint">{l.label}</p>
                      <p className="text-sm text-ink-soft">{l.value}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink" />
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 max-w-lg rotate-[-0.6deg] rounded-lg border border-rust/25 bg-rust/[0.05] p-6">
            <p className="label text-[10px] text-rust">{feedback.kicker}</p>
            <p className="font-display mt-2 text-xl italic tracking-tight text-ink">
              {feedback.line}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{feedback.body}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
