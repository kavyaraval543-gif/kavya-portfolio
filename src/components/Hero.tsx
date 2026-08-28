"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "./Container";
import { Button } from "./Button";
import { RotatingBadge } from "./RotatingBadge";
import { EASE_OUT } from "@/lib/motion";

const TAGS = [
  {
    id: "status",
    depth: 0.5,
    rotate: -3,
    className: "left-[4%] top-[14%] sm:left-[8%]",
    content: "Open to internships & opportunities",
    dot: true,
  },
  {
    id: "projects",
    depth: 0.8,
    rotate: 2,
    className: "right-[4%] top-[10%] sm:right-[10%] sm:top-[16%]",
    content: "65+ projects, three teams",
    dot: false,
  },
  {
    id: "ai",
    depth: 0.35,
    rotate: 1,
    className: "right-[4%] top-[40%] sm:right-[13%]",
    content: "coordinating with an AI team",
    dot: false,
  },
] as const;

const headline = [
  { text: "I turn chaos", indent: "" },
  { text: "into systems", indent: "ml-[6%] sm:ml-[14%]" },
  { text: "that ship.", indent: "ml-[2%] sm:ml-[4%]" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const tagRefs = useRef(new Map<string, HTMLDivElement>());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    let raf = 0;
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      tagRefs.current.forEach((el, id) => {
        const depth = TAGS.find((t) => t.id === id)?.depth ?? 0.3;
        el.style.transform = `translate(${x * depth * 16}px, ${y * depth * 16}px) rotate(var(--tag-rotate, 0deg))`;
      });
      raf = requestAnimationFrame(tick);
    };

    section.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const tagsY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const opacity = useTransform(scrollYProgress, [0, 0.75, 1], [1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-20 pt-32"
    >
      <span
        aria-hidden
        className="vertical-rl label pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 text-[10px] text-ink-faint lg:block"
      >
        Product · Technical PM · Data · AI
      </span>

      <motion.div style={{ y: tagsY }} aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {TAGS.map((tag) => (
          <div
            key={tag.id}
            ref={(el) => {
              if (el) tagRefs.current.set(tag.id, el);
              else tagRefs.current.delete(tag.id);
            }}
            className={`absolute ${tag.className}`}
            style={{
              "--tag-rotate": `${tag.rotate}deg`,
              transform: `rotate(${tag.rotate}deg)`,
            } as React.CSSProperties}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE_OUT }}
              className="label flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-3 py-1.5 text-[10px] text-ink-muted shadow-[2px_2px_0_0_var(--line)]"
            >
              {tag.dot ? (
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rust opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rust" />
                </span>
              ) : null}
              {tag.content}
            </motion.div>
          </div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.05, ease: EASE_OUT }}
          className="absolute right-[6%] top-[56%] hidden lg:block"
        >
          <RotatingBadge text="Chaos in · Systems out" />
        </motion.div>
      </motion.div>

      <motion.div style={{ y: headlineY, opacity }}>
        <Container>
          <p className="label mb-8 text-[11px] text-ink-muted md:hidden">
            Product · Technical PM · Data · AI
          </p>

          <h1 className="font-display text-[15vw] font-medium leading-[0.94] tracking-tight text-ink sm:text-[10vw] md:text-[8vw] lg:text-[6.6vw]">
            {headline.map((line, i) => (
              <span key={line.text} className={`block overflow-hidden ${line.indent}`}>
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease: EASE_OUT }}
                  className={`block ${i === 2 ? "italic text-rust" : ""}`}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE_OUT }}
              className="max-w-sm text-pretty text-base leading-relaxed text-ink-soft sm:ml-[8%]"
            >
              I work across product thinking, technical execution, analytics,
              and workflow design to turn ambiguous problems into measurable
              outcomes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-4"
            >
              <Button href="#work" icon={<ArrowRight className="h-4 w-4" />}>
                View selected work
              </Button>
              <Button href="#contact" variant="secondary">
                Let&apos;s connect
              </Button>
            </motion.div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
