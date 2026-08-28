"use client";

import { motion } from "framer-motion";
import { Truck, ScanLine, DoorOpen, Warehouse, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { accent, AccentKey } from "@/lib/accent";
import type { Project } from "@/data/projects";

function Chrome() {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      <span className="mono-label ml-2 text-[9px] text-white/25">
        preview — illustrative
      </span>
    </div>
  );
}

function CRMVisual({ a }: { a: (typeof accent)[AccentKey] }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="grid flex-1 grid-cols-3 gap-2 p-3">
        {["Projects", "Quotations", "Pricing"].map((label, i) => (
          <div
            key={label}
            className="rounded-md border border-white/10 bg-white/[0.02] p-2"
          >
            <span className="mono-label text-[8px] text-white/30">{label}</span>
            <div className={cn("mt-1 font-mono text-sm font-medium", a.text)}>
              {i === 0 ? "65+" : i === 1 ? "20+" : "Live"}
            </div>
          </div>
        ))}
        <div className="col-span-3 flex items-end gap-1 rounded-md border border-white/10 bg-white/[0.02] p-3">
          {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
            <motion.span
              key={i}
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className={cn("w-full rounded-sm", a.bgSoft)}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function OlistVisual({ a }: { a: (typeof accent)[AccentKey] }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex-1 p-3">
        <div className="mb-3 flex gap-2">
          {["99K+ orders", "96K+ customers", "$16M+ revenue"].map((s) => (
            <span
              key={s}
              className="mono-label rounded-full border border-white/10 px-2 py-1 text-[8px] text-white/40"
            >
              {s}
            </span>
          ))}
        </div>
        <svg viewBox="0 0 300 90" className="h-20 w-full">
          <polyline
            points="0,70 40,55 80,60 120,35 160,42 200,20 240,28 300,10"
            fill="none"
            className={a.stroke}
            strokeWidth="2"
            opacity={0.8}
          />
          {[0, 40, 80, 120, 160, 200, 240, 300].map((x, i) => {
            const ys = [70, 55, 60, 35, 42, 20, 28, 10];
            return <circle key={x} cx={x} cy={ys[i]} r="2.5" className={a.fill} />;
          })}
        </svg>
      </div>
    </div>
  );
}

function RiskVisual({ a }: { a: (typeof accent)[AccentKey] }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex flex-1 items-center gap-4 p-4">
        <div className="flex-1">
          <span className="mono-label text-[9px] text-white/30">
            High utilization
          </span>
          <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "32.5%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={cn("h-full rounded-full", a.bg)}
            />
          </div>
          <span className={cn("mono-label mt-1 block text-[10px]", a.text)}>
            32.5% default
          </span>
        </div>
        <div className="flex-1">
          <span className="mono-label text-[9px] text-white/30">
            Low utilization
          </span>
          <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "6%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-full rounded-full bg-white/25"
            />
          </div>
          <span className="mono-label mt-1 block text-[10px] text-white/40">
            6.0% default
          </span>
        </div>
      </div>
    </div>
  );
}

function CredVisual({ a }: { a: (typeof accent)[AccentKey] }) {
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
            className={cn("h-3.5 rounded-r-full", i === widths.length - 1 ? a.bg : a.bgSoft)}
            style={{ width: `${w}%` }}
          />
        ))}
      </div>
    </div>
  );
}

function SwiggyVisual({ a }: { a: (typeof accent)[AccentKey] }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="grid flex-1 grid-cols-5 gap-1.5 p-3">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-1 rounded-[3px] border border-white/10 bg-white/[0.02] p-1"
          >
            <span className={cn("h-0.5 w-2/3 rounded-full", a.bgSoft)} />
            <span className="h-full w-full rounded-[2px] bg-white/[0.04]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function YardVisual({ a }: { a: (typeof accent)[AccentKey] }) {
  return (
    <div className="flex h-full flex-col">
      <Chrome />
      <div className="flex flex-1 items-center justify-between gap-2 p-4">
        <Truck className="h-5 w-5 text-white/35" />
        <ArrowRight className="h-3 w-3 text-white/20" />
        <ScanLine className={cn("h-5 w-5", a.text)} />
        <ArrowRight className="h-3 w-3 text-white/20" />
        <DoorOpen className="h-5 w-5 text-white/35" />
        <ArrowRight className="h-3 w-3 text-white/20" />
        <Warehouse className="h-5 w-5 text-white/35" />
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  accentKey,
  className,
}: {
  visual: Project["visual"];
  accentKey: AccentKey;
  className?: string;
}) {
  const a = accent[accentKey];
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
        "bg-dot-grid overflow-hidden rounded-xl border border-white/10 bg-[#0b0c0e]",
        className
      )}
    >
      <Visual a={a} />
    </div>
  );
}
