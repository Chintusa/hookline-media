import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PenTool, Film, Share2, TrendingUp, Check, ArrowUpRight } from "lucide-react";
import { PILLARS, ROI_VALUE_HIGHLIGHTS } from "../data/hookline";
import { trackEvent } from "../utils/tracking";

const ICONS = [PenTool, Film, Share2, TrendingUp];

interface FourPillarSystemProps {
  onOpenBooking: (source: string) => void;
}

export default function FourPillarSystem({ onOpenBooking }: FourPillarSystemProps) {
  const [selectedId, setSelectedId] = useState(PILLARS[0].id);
  const active = PILLARS.find((p) => p.id === selectedId) || PILLARS[0];
  const ActiveIcon = ICONS[PILLARS.findIndex((p) => p.id === active.id)];

  return (
    <section id="system" className="defer-render border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              What You Get In Return
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
              Everything required to grow your profile &amp; turn views into clients.
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-surface p-1.5"
            role="tablist"
            aria-label="Growth Pillars"
          >
            {PILLARS.map((pillar) => {
              const isSelected = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedId(pillar.id);
                    trackEvent("pillar_tab_clicked", { pillar: pillar.title });
                  }}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected ? "text-obsidian" : "text-muted hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activePillarTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-lime-accent"
                    />
                  )}
                  <span className="relative z-10">
                    {pillar.number}. {pillar.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Spotlight Detail */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-surface p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-lime-accent/30 bg-lime-accent/10 text-lime-accent">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <p className="mt-4 font-mono text-xs font-bold uppercase tracking-widest text-muted">
                  Pillar {active.number} · {active.subtitle}
                </p>
                <h3 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
                  {active.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{active.summary}</p>
                <div className="mt-6 rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm font-semibold text-lime-accent">
                  Outcome: <span className="font-normal text-ink">{active.outcome}</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {active.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-obsidian/80 p-4"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                      <span className="text-sm font-medium text-ink">{del}</span>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    trackEvent("cta_click", {
                      location: "pillar_spotlight",
                      pillar: active.title,
                    });
                    onOpenBooking(`pillar_${active.id}`);
                  }}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-lime-accent transition-opacity hover:opacity-80"
                >
                  Install Pillar {active.number} for your brand
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean 2x2 Bento Overview */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx];
            const isSelected = pillar.id === selectedId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedId(pillar.id)}
                className={`group rounded-2xl border p-6 text-left transition-all sm:p-7 ${
                  isSelected
                    ? "border-lime-accent/50 bg-surfaceHover"
                    : "border-white/10 bg-surface hover:border-white/25"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-obsidian text-lime-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">PILLAR {pillar.number}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-ink">
                  {pillar.title} <span className="font-normal text-muted">· {pillar.subtitle}</span>
                </h3>
                <p className="mt-2 text-sm text-muted">{pillar.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pillar.deliverables.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-white/10 bg-obsidian px-2.5 py-1 text-xs text-ink/80"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Transparent Return on Investment Strip */}
        <div className="mt-6 grid gap-5 rounded-2xl border border-lime-accent/25 bg-surface p-6 sm:p-8 md:grid-cols-3">
          {ROI_VALUE_HIGHLIGHTS.map((roi) => (
            <div key={roi.label} className="border-white/10 md:border-r md:pr-6 last:border-r-0 last:pr-0">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-lime-accent">
                {roi.label}
              </p>
              <p className="mt-2 text-2xl font-extrabold text-ink">{roi.value}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{roi.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
