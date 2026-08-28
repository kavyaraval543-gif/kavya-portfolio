"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { contact } from "@/data/contact";
import { cn } from "@/lib/cn";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#process", label: "Process" },
  { href: "#toolbox", label: "Toolbox" },
  { href: "#contact", label: "Contact" },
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

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/5">
        <motion.div
          style={{ scaleX }}
          className="h-full origin-left bg-lime-300"
        />
      </div>

      <header
        className={cn(
          "fixed inset-x-0 top-[2px] z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-b border-white/10 bg-[#08090a]/75 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10">
          <Link
            href="/"
            className="mono-label flex items-center gap-2 text-sm text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded border border-white/20 text-[11px]">
              KR
            </span>
            <span className="hidden text-[11px] text-white/50 sm:inline">
              Kavya Raval
            </span>
          </Link>

          {isHome ? (
            <nav className="hidden items-center gap-8 md:flex">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="mono-label text-[11px] text-white/50 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          ) : (
            <Link
              href="/#work"
              className="mono-label hidden text-[11px] text-white/50 transition-colors hover:text-white md:inline"
            >
              ← All Work
            </Link>
          )}

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 lg:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-300" />
              </span>
              <span className="mono-label text-[10px] text-white/40">
                Open to opportunities
              </span>
            </div>
            {contact.resumeUrl ? (
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mono-label hidden items-center gap-1 text-[11px] text-white/70 transition-colors hover:text-white sm:flex"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded border border-white/15 text-white md:hidden"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-2 bg-[#08090a]/98 px-8 backdrop-blur-md md:hidden"
          >
            {(isHome
              ? links
              : [{ href: "/#work", label: "← All Work" }, ...links]
            ).map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className="py-3 text-3xl font-medium tracking-tight text-white"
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
