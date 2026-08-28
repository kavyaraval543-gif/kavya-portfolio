"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

const links = [
  { id: "work", href: "#work", label: "Work" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "about", href: "#about", label: "About" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) return;
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[90] h-[2px] bg-ink/10">
        <motion.div style={{ scaleX }} className="h-full origin-left bg-rust" />
      </div>

      <header className="fixed inset-x-0 top-0 z-[80] flex items-center justify-between border-b border-paper/10 bg-ink px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="font-display text-lg italic text-paper transition-opacity hover:opacity-70"
        >
          Kavya Raval
        </Link>

        {isHome ? (
          <nav className="label hidden items-center gap-7 text-[11px] text-paper/55 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.href}
                className="relative py-1 transition-colors hover:text-paper"
              >
                {l.label}
                {active === l.id ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute -bottom-0.5 left-0 right-0 h-px bg-rust-soft"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                ) : null}
              </a>
            ))}
          </nav>
        ) : (
          <Link
            href="/#work"
            className="label hidden text-[11px] text-paper/55 transition-colors hover:text-paper md:inline"
          >
            ← All work
          </Link>
        )}

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/20 text-paper md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={cn(
              "fixed inset-0 z-[85] flex flex-col justify-center gap-1 bg-paper px-8 md:hidden"
            )}
          >
            {(isHome
              ? links
              : [{ id: "work", href: "/#work", label: "← All work" }, ...links]
            ).map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className="font-display py-3 text-4xl italic text-ink"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
