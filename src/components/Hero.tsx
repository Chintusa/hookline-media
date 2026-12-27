import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  PenTool,
  Film,
  Share2,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { PIPELINE_STAGES, SITE_META } from "../data/hookline";
import { trackEvent } from "../utils/tracking";

interface HeroProps {
  onOpenBooking: (source: string) => void;
}

const STAGE_ICONS = [PenTool, Film, Share2, MessageSquare, TrendingUp];

export default function Hero({ onOpenBooking }: HeroProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const activeStage = PIPELINE_STAGES[activeIdx];

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 pb-20 pt-14 sm:pb-28 sm:pt-20"
    >
      {/* Subtle dark editorial grid */}
      <div className="pointer-events-none absolute inset-0 bg-editorial-grid grid-mask" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-lime-accent/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-4 py-1.5 text-xs font-semibold text-ink sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-lime-accent" />
              <span>{SITE_META.heroBadge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 font-sans text-4xl font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[64px]"
            >
              Turn your social profile into a predictable{" "}
              <span className="text-lime-accent">client engine.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Hookline Media is a done-for-you Social Media Marketing, Management &amp; Content
              Agency for coaches and business owners. We turn 60 minutes of your week into
              high-retention Reels, authority posts, and inbound client enquiries—without chasing
              algorithms.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", {
                    location: "hero_primary",
                    label: "Book Your Free Growth Audit",
                  });
                  onOpenBooking("hero_primary");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-lime-accent px-7 py-4 text-sm font-extrabold text-obsidian transition-all hover:bg-lime-dark hover:-translate-y-0.5 sm:text-base"
              >
                Book Your Free Growth Audit
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href="#transformations"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "hero_secondary",
                    label: "View Before & After Results",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-surface px-6 py-4 text-sm font-semibold text-ink transition-colors hover:border-white/30 hover:bg-surfaceHover sm:text-base"
              >
                View Before &amp; After Results
                <ArrowRight className="h-4 w-4 text-muted" />
              </a>
            </motion.div>
          </div>

          {/* Right visual card: Interactive 4-stage pipeline -> Booked Call */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/10 bg-surface p-5 shadow-2xl shadow-black/50 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-lime-accent">
                    Content-to-Client Pipeline
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink">
                    Click any stage to inspect the flow
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-accent/25 bg-lime-accent/10 px-2.5 py-1 text-[11px] font-semibold text-lime-accent">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-accent" />
                  Live Flow
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {PIPELINE_STAGES.map((stage, idx) => {
                  const Icon = STAGE_ICONS[idx];
                  const isActive = idx === activeIdx;
                  const isFinal = idx === PIPELINE_STAGES.length - 1;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIdx(idx);
                      }}
                      className={`group flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all ${
                        isActive
                          ? "border-lime-accent/60 bg-lime-accent/[0.08]"
                          : "border-white/5 bg-obsidian/80 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isActive
                              ? "border-lime-accent bg-lime-accent text-obsidian"
                              : isFinal
                              ? "border-lime-accent/30 bg-lime-accent/10 text-lime-accent"
                              : "border-white/10 bg-surface text-muted group-hover:text-ink"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] text-muted">
                              {isFinal ? "→" : `0${stage.id}.`}
                            </span>
                            <span className="text-sm font-semibold text-ink">{stage.label}</span>
                          </div>
                          <span className="text-xs text-muted">{stage.short}</span>
                        </div>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                          isActive
                            ? "bg-lime-accent/20 text-lime-accent"
                            : "bg-white/5 text-muted"
                        }`}
                      >
                        {stage.timing}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Detail Readout */}
              <div className="mt-4 min-h-[96px] rounded-xl border border-white/10 bg-obsidian p-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-lime-accent">
                        {activeStage.id === 5 ? "Final Outcome" : `Stage 0${activeStage.id}`} ·{" "}
                        {activeStage.label}
                      </span>
                      <span className="text-[11px] text-muted">{activeStage.metric}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {activeStage.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
