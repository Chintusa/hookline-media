import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Maximize2, X, Check, ArrowUpRight, ExternalLink } from "lucide-react";
import {
  SAMPLE_CATEGORIES,
  WORK_SAMPLES,
  type SampleCategory,
  type WorkSample,
} from "../data/hookline";
import { trackEvent } from "../utils/tracking";
import { useModalA11y } from "../hooks/useModalA11y";

function SampleVisual({ sample, expanded = false }: { sample: WorkSample; expanded?: boolean }) {
  const heightClass = expanded
    ? sample.format === "9:16"
      ? "h-[430px] sm:h-[480px]"
      : "h-[280px] sm:h-[340px]"
    : sample.format === "9:16"
      ? "aspect-[9/16] max-h-[300px] mx-auto"
      : "aspect-[16/9]";

  if (sample.videoUrl) {
    const isDriveEmbed = sample.videoUrl.includes("drive.google.com");
    const posterSrc = sample.posterUrl || sample.thumbnailUrl;

    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-black ${heightClass}`}
      >
        {expanded ? (
          isDriveEmbed ? (
            <iframe
              src={sample.videoUrl}
              title={sample.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
              className="h-full w-full border-0"
            />
          ) : (
            <video
              src={sample.videoUrl}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          )
        ) : (
          <>
            {posterSrc ? (
              <img
                src={posterSrc}
                alt={sample.title}
                width={sample.format === "9:16" ? 720 : 1280}
                height={sample.format === "9:16" ? 1280 : 720}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top opacity-90 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-obsidian" />
            )}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-lime-accent/60 bg-lime-accent/20 text-lime-accent backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>
            </div>
          </>
        )}
      </div>
    );
  }

  if (sample.thumbnailUrl) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-white/10 bg-obsidian ${heightClass}`}
      >
        <img
          src={sample.thumbnailUrl}
          alt={sample.title}
          width={sample.format === "9:16" ? 720 : 1280}
          height={sample.format === "9:16" ? 1280 : 720}
          loading={expanded ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return null;
}

interface SamplesGalleryProps {
  onOpenBooking: (source: string) => void;
}

export default function SamplesGallery({ onOpenBooking }: SamplesGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<SampleCategory>("All Samples");
  const [selectedSample, setSelectedSample] = useState<WorkSample | null>(null);

  const filtered =
    activeCategory === "All Samples"
      ? WORK_SAMPLES
      : WORK_SAMPLES.filter((s) => s.category === activeCategory);

  const closeSample = useCallback(() => setSelectedSample(null), []);
  const modalRef = useModalA11y<HTMLDivElement>(Boolean(selectedSample), closeSample);

  const handleOpenSample = (sample: WorkSample) => {
    setSelectedSample(sample);
    trackEvent("sample_viewed", {
      sampleId: sample.id,
      title: sample.title,
      category: sample.category,
    });
  };

  return (
    <section id="samples" className="defer-render border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              Work Samples &amp; Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
              Inspect real client Reels &amp; growth proof.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter Portfolio Samples"
          >
            {SAMPLE_CATEGORIES.map((category) => {
              const isSelected = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(category);
                    trackEvent("sample_filter_clicked", { category });
                  }}
                  className={`relative rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? "border-lime-accent text-obsidian"
                      : "border-white/10 bg-surface text-muted hover:border-white/25 hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSampleFilter"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-lime-accent"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((sample) => (
              <motion.button
                key={sample.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => handleOpenSample(sample)}
                className="group flex flex-col rounded-2xl border border-white/10 bg-surface p-4 text-left transition-all hover:border-lime-accent/45 hover:bg-surfaceHover"
              >
                <div className="relative w-full overflow-hidden rounded-xl bg-obsidian/80 p-2">
                  <SampleVisual sample={sample} />
                  <span className="pointer-events-none absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col px-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-lime-accent">
                      {sample.category}
                    </span>
                    <span className="rounded border border-white/10 px-2 py-0.5 font-mono text-[11px] text-muted">
                      {sample.format}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-ink">{sample.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                    {sample.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-ink transition-colors group-hover:text-lime-accent">
                    {sample.videoUrl ? "Watch Full Video" : "Inspect Case Proof"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedSample && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedSample(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sample-modal-title"
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-surface p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedSample(null)}
                aria-label="Close sample preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian text-ink transition-colors hover:border-lime-accent/60 hover:text-lime-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className={selectedSample.format === "9:16" ? "md:col-span-5" : "md:col-span-7"}>
                  <SampleVisual sample={selectedSample} expanded />
                </div>

                <div className={selectedSample.format === "9:16" ? "md:col-span-7" : "md:col-span-5"}>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-lime-accent">
                    {selectedSample.category} · {selectedSample.format}
                  </span>
                  <h3
                    id="sample-modal-title"
                    className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl"
                  >
                    {selectedSample.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{selectedSample.detail}</p>

                  <div className="mt-5 space-y-2">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                      Included Deliverables
                    </p>
                    {selectedSample.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-ink/90">
                        <Check className="h-4 w-4 shrink-0 text-lime-accent" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const sampleId = selectedSample.id;
                      setSelectedSample(null);
                      onOpenBooking(`sample_${sampleId}`);
                    }}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime-accent px-5 py-3 text-sm font-bold text-obsidian transition-colors hover:bg-lime-dark"
                  >
                    Build This For My Profile
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {selectedSample.driveViewUrl && (
                    <a
                      href={selectedSample.driveViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:border-white/30 hover:text-ink"
                    >
                      Open Video in Google Drive
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
