import { motion } from "framer-motion";
import { XCircle, CheckCircle2, ImagePlus, ArrowRight } from "lucide-react";
import { TRANSFORMATIONS } from "../data/hookline";
import { trackEvent } from "../utils/tracking";

interface BeforeAfterShowcaseProps {
  onOpenBooking: (source: string) => void;
}

export default function BeforeAfterShowcase({ onOpenBooking }: BeforeAfterShowcaseProps) {
  return (
    <section id="transformations" className="defer-render border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              Verified Client Proof
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
              Real Transformations
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              See what shifts when coaches and studio owners stop guessing content and plug into a
              consistent, retention-first social engine.
            </p>
          </div>
          <p className="text-xs font-medium text-muted">
            Real client metrics, edits &amp; profile growth
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {TRANSFORMATIONS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-surface"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-muted">
                    Case 0{idx + 1} · {item.niche}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                    {item.clientLabel}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-accent/35 bg-lime-accent/10 px-4 py-1.5 text-xs font-bold text-lime-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime-accent" />
                  {item.outcomeBadge}
                </span>
              </div>

              {/* Before vs After + Screenshot Placeholder */}
              <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                {/* BEFORE */}
                <div className="rounded-xl border border-red-500/20 bg-obsidian/80 p-5 lg:col-span-4">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded bg-red-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-red-400">
                      Before
                    </span>
                    <span className="text-xs text-muted">Disconnected Stack</span>
                  </div>
                  <ul className="space-y-3">
                    {item.before.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-muted">
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* AFTER */}
                <div className="rounded-xl border border-lime-accent/35 bg-obsidian/80 p-5 lg:col-span-4">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded bg-lime-accent/15 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-lime-accent">
                      After
                    </span>
                    <span className="text-xs text-ink/80">Hookline Media System</span>
                  </div>
                  <ul className="space-y-3">
                    {item.after.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Proof Visual / Action Card */}
                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-obsidian/80 p-5 lg:col-span-4">
                  {item.screenshotUrl ? (
                    <div className="space-y-3">
                      <img
                        src={item.screenshotUrl}
                        alt={`${item.clientLabel} verified growth proof`}
                        width={1200}
                        height={1200}
                        loading="lazy"
                        decoding="async"
                        className="w-full rounded-lg border border-white/10 object-cover"
                      />
                      {item.secondaryScreenshotUrl && (
                        <img
                          src={item.secondaryScreenshotUrl}
                          alt={`${item.clientLabel} live Instagram profile`}
                          width={1080}
                          height={900}
                          loading="lazy"
                          decoding="async"
                          className="max-h-44 w-full rounded-lg border border-white/10 object-cover object-top"
                        />
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-1 flex-col items-center justify-center py-6 text-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-lime-accent/30 bg-lime-accent/10 text-lime-accent">
                        <ImagePlus className="h-5 w-5" />
                      </div>
                      <p className="mt-3 text-sm font-bold text-ink">{item.screenshotNote}</p>
                      <p className="mt-1 max-w-[230px] text-xs text-muted">
                        Watch the real client video and edited Reel samples right below.
                      </p>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("cta_click", {
                        location: "before_after",
                        caseId: item.id,
                      });
                      onOpenBooking(`transformation_${item.id}`);
                    }}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-surface px-4 py-2.5 text-xs font-bold text-ink transition-colors hover:border-lime-accent/50 hover:text-lime-accent"
                  >
                    Build this for my brand
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
