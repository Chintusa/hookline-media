import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star, X, Video, ExternalLink } from "lucide-react";
import {
  VIDEO_TESTIMONIALS,
  TEXT_TESTIMONIALS,
  type VideoTestimonial,
} from "../data/hookline";
import { trackEvent } from "../utils/tracking";
import { useModalA11y } from "../hooks/useModalA11y";

/**
 * =====================================================================
 * TESTIMONIALS SECTION — PLACEHOLDER NOTICE
 * All client names, quotes, results, avatars, and video URLs come from
 * src/data/hookline.ts (VIDEO_TESTIMONIALS & TEXT_TESTIMONIALS).
 * Replace them with verified real client testimonials before going live.
 * =====================================================================
 */
export default function Testimonials() {
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  const closeVideo = useCallback(() => setActiveVideo(null), []);
  const modalRef = useModalA11y<HTMLDivElement>(Boolean(activeVideo), closeVideo);

  return (
    <section id="testimonials" className="defer-render border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              Client Proof
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
              What Coaches Say About Hookline Media
            </h2>
          </div>
          <p className="text-xs text-muted">
            Verified client feedback &amp; short-form work
          </p>
        </div>

        {/* Video Testimonial Placeholder Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {VIDEO_TESTIMONIALS.map((vid, idx) => (
            <motion.button
              key={vid.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              onClick={() => {
                setActiveVideo(vid);
                trackEvent("video_testimonial_clicked", { id: vid.id, niche: vid.niche });
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface text-left transition-all hover:border-lime-accent/45"
            >
                <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden bg-obsidian">
                  {vid.posterUrl ? (
                    <img
                      src={vid.posterUrl}
                      alt={vid.name}
                      width={720}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top opacity-85 transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-obsidian" />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-surface/90 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                    {vid.id === "vid-peter-hachaj" ? "Client Review" : "Edited Reel"}
                  </span>
                  <span className="absolute right-3.5 top-3.5 rounded bg-black/75 px-2 py-0.5 font-mono text-[11px] text-ink">
                    {vid.duration}
                  </span>

                  <div className="absolute z-10 flex h-14 w-14 items-center justify-center rounded-full border border-lime-accent/60 bg-lime-accent/20 text-lime-accent backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm italic leading-relaxed text-ink/90">&ldquo;{vid.quote}&rdquo;</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-sm font-bold text-ink">{vid.name}</p>
                    <p className="text-xs text-muted">{vid.niche}</p>
                  </div>
                  <Video className="h-4 w-4 text-lime-accent" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Text Testimonial Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TEXT_TESTIMONIALS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-surface p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-0.5 text-lime-accent" aria-label={`${card.rating} out of 5 stars`}>
                  {Array.from({ length: card.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span className="rounded-full border border-lime-accent/30 bg-lime-accent/10 px-2 py-0.5 text-[11px] font-bold text-lime-accent">
                  {card.result}
                </span>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                &ldquo;{card.quote}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                {card.avatarUrl ? (
                  <img
                    src={card.avatarUrl}
                    alt={card.name}
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian font-mono text-xs font-bold text-lime-accent">
                    {card.avatarInitials}
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-ink">{card.name}</p>
                  <p className="text-xs text-muted">{card.niche}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Video Placeholder Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Video testimonial preview"
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-surface p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian text-ink hover:text-lime-accent"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="text-xl font-bold text-ink">{activeVideo.name}</h3>
              <p className="text-xs text-muted">{activeVideo.niche}</p>

              <div className="mt-4 flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black text-center">
                {activeVideo.videoUrl ? (
                  activeVideo.videoUrl.includes("drive.google.com") ? (
                    <iframe
                      src={activeVideo.videoUrl}
                      title={activeVideo.name}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <video
                      src={activeVideo.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full object-contain"
                    />
                  )
                ) : (
                  <>
                    <Video className="h-8 w-8 text-lime-accent" />
                    <p className="mt-3 text-sm font-bold text-ink">Video Testimonial Slot</p>
                    <p className="mt-1 max-w-sm text-xs text-muted">
                      Add your Loom, YouTube embed, Vimeo, or MP4 URL inside{" "}
                      <code className="text-ink">VIDEO_TESTIMONIALS</code> in{" "}
                      <code className="text-ink">src/data/hookline.ts</code>.
                    </p>
                  </>
                )}
              </div>

              {activeVideo.driveViewUrl && (
                <a
                  href={activeVideo.driveViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-obsidian/80 px-4 py-2.5 text-xs font-semibold text-muted transition-colors hover:border-white/30 hover:text-ink"
                >
                  Open Video in Google Drive
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
