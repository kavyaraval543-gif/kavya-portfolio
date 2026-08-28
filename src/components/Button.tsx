"use client";

import Link from "next/link";
import { ReactNode, MouseEvent, useRef } from "react";
import { cn } from "@/lib/cn";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: ReactNode;
};

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
};

type ButtonAsButton = BaseProps & {
  href?: undefined;
  onClick?: () => void;
  external?: never;
};

type Props = ButtonAsLink | ButtonAsButton;

const variants = {
  primary: "bg-ink text-paper hover:bg-rust focus-visible:outline-ink",
  secondary:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink/5 focus-visible:outline-ink/50",
  ghost: "text-ink-muted hover:text-ink",
};

function useMagnetic() {
  const ref = useRef<HTMLElement | null>(null);

  const onMouseMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  return { ref, onMouseMove, onMouseLeave };
}

export function Button(props: Props) {
  const { children, variant = "primary", className, icon } = props;
  const { ref, onMouseMove, onMouseLeave } = useMagnetic();

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium",
    "transition-[background-color,border-color,color,transform] duration-300 ease-out will-change-transform",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variants[variant],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );

  if (props.href) {
    if (props.external) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={props.href}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      onClick={props.onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={classes}
    >
      {content}
    </button>
  );
}
