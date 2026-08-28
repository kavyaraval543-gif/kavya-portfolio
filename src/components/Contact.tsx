"use client";

import { Mail, ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { contact } from "@/data/contact";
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
        <div className="mono-label mb-6 flex items-center gap-3 text-[11px] text-white/40">
          <span className="h-px w-6 bg-white/25" />
          Contact
        </div>

        <h2 className="max-w-4xl text-[11vw] font-medium leading-[0.95] tracking-tight text-white sm:text-[7vw] md:text-[5.5vw] lg:text-[4.6vw]">
          {headline.map((line, i) => (
            <Reveal key={line} delay={i * 0.1} y={30}>
              <span className={i === headline.length - 1 ? "block text-lime-300" : "block"}>
                {line}
              </span>
            </Reveal>
          ))}
        </h2>

        <Reveal delay={0.4}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/50 sm:text-lg">
            I&apos;m interested in opportunities across Technical Project
            Management, Product, Data, and Technology.
          </p>
        </Reveal>

        <Reveal delay={0.5}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            {links[0]?.href ? (
              <Button href={links[0].href} external icon={<ArrowRight className="h-4 w-4" />}>
                Start a Conversation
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
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-300 hover:border-white/25"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors duration-300 group-hover:border-lime-300/40 group-hover:text-lime-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="mono-label text-[10px] text-white/35">
                        {l.label}
                      </p>
                      <p className="text-sm text-white/70">{l.value}</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/20 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white/50" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>

      <Container className="mt-24">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="mono-label text-[10px] text-white/25">
            © {new Date().getFullYear()} Kavya Raval
          </p>
          <p className="mono-label text-[10px] text-white/25">
            Built with Next.js, TypeScript &amp; Framer Motion
          </p>
        </div>
      </Container>
    </section>
  );
}
