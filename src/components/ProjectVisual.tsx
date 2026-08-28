"use client";

import { motion } from "framer-motion";
import { Truck, ScanLine, DoorOpen, Warehouse, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { tone } from "@/lib/tone";
import type { Project, Tone } from "@/data/projects";

type ToneClasses = (typeof tone)[Tone];

function Chrome() {
  return (
    <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2">
      <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
      <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
      <span className="h-1.5 w-1.5 rounded-full bg-ink/15" />
      <span className="label ml-2 text-[9px] text-ink-faint">illustrative</span>
    </div>
  );
}

function CRMVisual({ t }: { t: ToneClasses }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="grid flex-1 grid-cols-3 gap-2 p-3">
        {["Projects", "Quotations", "Pricing"].map((label, i) => (
          <div key={label} className="rounded-md border border-ink/10 bg-paper-deep/60 p-2">
            <span className="label text-[8px] text-ink-faint">{label}</span>
            <div className={cn("mt-1 font-mono text-sm font-medium", t.text)}>
              {i === 0 ? "65+" : i === 1 ? "20+" : "Live"}
            </div>
          </div>
        ))}
        <div className="col-span-3 flex items-end gap-1 rounded-md border border-ink/10 bg-paper-deep/60 p-3">
          {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className={cn("w-full rounded-sm", t.bgSoft)}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function OlistVisual({ t }: { t: ToneClasses }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex-1 p-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {["99K+ orders", "96K+ customers", "$16M+ revenue"].map((s) => (
            <span
              key={s}
              className="label rounded-full border border-ink/10 px-2 py-1 text-[8px] text-ink-muted"
            >
              {s}
            </span>
          ))}
        </div>
        <svg viewBox="0 0 300 90" className="h-20 w-full">
          <polyline
            points="0,70 40,55 80,60 120,35 160,42 200,20 240,28 300,10"
            fill="none"
            className={t.stroke}
            strokeWidth="2"
            opacity={0.8}
          />
          {[0, 40, 80, 120, 160, 200, 240, 300].map((x, i) => {
            const ys = [70, 55, 60, 35, 42, 20, 28, 10];
            return <circle key={x} cx={x} cy={ys[i]} r="2.5" className={t.fill} />;
          })}
        </svg>
      </div>
    </div>
  );
}

function RiskVisual({ t }: { t: ToneClasses }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="flex-1">
          <span className="label text-[9px] text-ink-faint">High utilization</span>
          <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-ink/8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "32.5%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={cn("h-full rounded-full", t.bg)}
            />
          </div>
          <span className={cn("label mt-1 block text-[10px]", t.text)}>32.5% default</span>
        </div>
        <div className="flex-1">
          <span className="label text-[9px] text-ink-faint">Low utilization</span>
          <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-ink/8">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "6%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full bg-ink/25"
            />
          </div>
          <span className="label mt-1 block text-[10px] text-ink-muted">6.0% default</span>
        </div>
      </div>
    </div>
  );
}

function CredVisual({ t }: { t: ToneClasses }) {
  const widths = [95, 78, 60, 42, 28];
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex flex-1 flex-col justify-center gap-1.5 p-4">
        {widths.map((w, i) => (
          <motion.div
            key={i}
            initial={{ width: 0 }}
            whileInView={{ width: `${w}%` }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className={cn("h-3.5 rounded-r-full", i === widths.length - 1 ? t.bg : t.bgSoft)}
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function SwiggyVisual({ t }: { t: ToneClasses }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="grid flex-1 grid-cols-5 gap-1.5 p-3">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1 rounded-[3px] border border-ink/10 bg-paper-deep/60 p-1">
            <span className={cn("h-0.5 w-2/3 rounded-full", t.bgSoft)} />
            <span className="h-full w-full rounded-[2px] bg-ink/5" />
          </div>
        ))}
      </div>
    </div>
  );
}

function YardVisual({ t }: { t: ToneClasses }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex flex-1 items-center justify-between gap-2 p-4">
        <Truck className="h-5 w-5 text-ink-muted" />
        <ArrowRight className="h-3 w-3 text-ink-faint" />
        <ScanLine className={cn("h-5 w-5", t.text)} />
        <ArrowRight className="h-3 w-3 text-ink-faint" />
        <DoorOpen className="h-5 w-5 text-ink-muted" />
        <ArrowRight className="h-3 w-3 text-ink-faint" />
        <Warehouse className="h-5 w-5 text-ink-muted" />
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  toneKey,
  className,
}: {
  visual: Project["visual"];
  toneKey: Tone;
  className?: string;
}) {
  const t = tone[toneKey];
  const map = {
    crm: CRMVisual,
    olist: OlistVisual,
    risk: RiskVisual,
    cred: CredVisual,
    swiggy: SwiggyVisual,
    yard: YardVisual,
  };
  const Visual = map[visual];

  return (
    <div
      className={cn(
        "bg-graph overflow-hidden rounded-xl border border-ink/10 bg-paper",
        className
      )}
    >
      <Visual t={t} />
    </div>
  );
}
