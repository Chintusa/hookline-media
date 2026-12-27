import { useState, useEffect, useCallback, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Sparkles, Loader2 } from "lucide-react";
import {
  ExitLeadSchema,
  getFirstFieldErrors,
  type ExitLeadFieldErrors,
} from "../schemas/forms";
import { handleExitLeadSubmit, trackEvent } from "../utils/tracking";
import { useModalA11y } from "../hooks/useModalA11y";

const SESSION_KEY = "hookline_exit_popup_seen";
const DELAY_MS = 15000;

interface ExitIntentPopupProps {
  /** Ensures mobile bottom sheet never collides with the cookie consent bar */
  cookieBannerVisible: boolean;
}

export default function ExitIntentPopup({ cookieBannerVisible }: ExitIntentPopupProps) {
  const [visible, setVisible] = useState(false);
  const [mobileReady, setMobileReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [contact, setContact] = useState("");
  const [handleOrUrl, setHandleOrUrl] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ExitLeadFieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState<"live_sent" | "demo_mode" | null>(null);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;

    let eligible = false;
    const timer = window.setTimeout(() => {
      eligible = true;
      if (window.innerWidth < 768 && sessionStorage.getItem(SESSION_KEY) !== "1") {
        setMobileReady(true);
      }
    }, DELAY_MS);

    const handleMouseLeave = (e: MouseEvent) => {
      if (!eligible) return;
      if (window.innerWidth < 768) return;
      if (e.clientY <= 12 && sessionStorage.getItem(SESSION_KEY) !== "1") {
        sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(true);
        trackEvent("exit_popup_shown", { device: "desktop" });
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // Show mobile bottom sheet only once the 15s timer passed AND cookie bar is gone
  useEffect(() => {
    if (!mobileReady || !isMobile || cookieBannerVisible) return;
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(true);
    trackEvent("exit_popup_shown", { device: "mobile" });
  }, [mobileReady, isMobile, cookieBannerVisible]);

  const closePopup = useCallback(() => setVisible(false), []);
  const desktopModalRef = useModalA11y<HTMLDivElement>(visible && !isMobile, closePopup);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const parsed = ExitLeadSchema.safeParse({
      contact,
      handleOrUrl,
      source: isMobile ? "mobile_bottom_sheet" : "desktop_exit_intent",
    });

    if (!parsed.success) {
      setFieldErrors(getFirstFieldErrors(parsed.error) as ExitLeadFieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const response = await handleExitLeadSubmit(parsed.data);
      if (!response.ok) {
        setSubmitError(response.error || "Could not send right now. Please try again.");
        return;
      }
      setSubmittedMode(response.mode);
      window.setTimeout(() => setVisible(false), 2800);
    } catch {
      setSubmitError("Could not send right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {visible &&
        (isMobile ? (
          /* Mobile: Sleek non-blocking bottom-sheet banner (SEO friendly) */
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-x-3 bottom-3 z-[80] rounded-2xl border border-lime-accent/35 bg-surface p-4 shadow-2xl md:hidden"
            role="dialog"
            aria-label="Free Growth and AI System Blueprint"
          >
            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Dismiss blueprint offer"
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-obsidian text-muted"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {submittedMode ? (
              <div role="status" aria-live="polite" className="flex items-center gap-3 py-2">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-lime-accent" />
                <p className="text-sm font-semibold text-ink">
                  {submittedMode === "live_sent"
                    ? "Blueprint sent! Check "
                    : "Blueprint queued (demo) for "}
                  <span className="text-lime-accent">{contact.trim()}</span>.
                </p>
              </div>
            ) : (
              <>
                <p className="pr-8 text-sm font-extrabold text-ink">
                  Before you go — get our free Content-to-Client Growth Blueprint
                </p>
                <form onSubmit={handleSubmit} className="mt-3 space-y-2" noValidate>
                  <div>
                    <label htmlFor="exit-m-contact" className="sr-only">
                      Email or WhatsApp Number
                    </label>
                    <input
                      id="exit-m-contact"
                      type="text"
                      aria-invalid={Boolean(fieldErrors.contact)}
                      aria-describedby={fieldErrors.contact ? "exit-m-contact-err" : undefined}
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        setFieldErrors((p) => ({ ...p, contact: undefined }));
                      }}
                      placeholder="Email or WhatsApp Number"
                      className={`w-full rounded-lg border bg-obsidian px-3 py-2.5 text-xs text-ink placeholder:text-muted/70 focus:outline-none ${
                        fieldErrors.contact
                          ? "border-red-400/80 focus:border-red-400"
                          : "border-white/15 focus:border-lime-accent"
                      }`}
                    />
                    {fieldErrors.contact && (
                      <p id="exit-m-contact-err" role="alert" className="mt-1 text-[11px] text-red-400">
                        {fieldErrors.contact}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="exit-m-handle" className="sr-only">
                      Website or Instagram Handle
                    </label>
                    <input
                      id="exit-m-handle"
                      type="text"
                      aria-invalid={Boolean(fieldErrors.handleOrUrl)}
                      aria-describedby={fieldErrors.handleOrUrl ? "exit-m-handle-err" : undefined}
                      value={handleOrUrl}
                      onChange={(e) => {
                        setHandleOrUrl(e.target.value);
                        setFieldErrors((p) => ({ ...p, handleOrUrl: undefined }));
                      }}
                      placeholder="Website or Instagram Handle"
                      className={`w-full rounded-lg border bg-obsidian px-3 py-2.5 text-xs text-ink placeholder:text-muted/70 focus:outline-none ${
                        fieldErrors.handleOrUrl
                          ? "border-red-400/80 focus:border-red-400"
                          : "border-white/15 focus:border-lime-accent"
                      }`}
                    />
                    {fieldErrors.handleOrUrl && (
                      <p id="exit-m-handle-err" role="alert" className="mt-1 text-[11px] text-red-400">
                        {fieldErrors.handleOrUrl}
                      </p>
                    )}
                  </div>
                  {submitError && (
                    <p role="alert" className="text-[11px] text-red-400">
                      {submitError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-lime-accent px-4 py-2.5 text-xs font-bold text-obsidian disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Me the Blueprint
                        <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        ) : (
          /* Desktop: Centered Exit-Intent Modal */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] hidden items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:flex"
            onClick={() => setVisible(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-modal-title"
          >
            <motion.div
              ref={desktopModalRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-lime-accent/35 bg-surface p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Close popup"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-obsidian text-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              {submittedMode ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center py-6 text-center"
                >
                  <CheckCircle2 className="h-10 w-10 text-lime-accent" />
                  <h3 className="mt-3 text-xl font-bold text-ink">On its way!</h3>
                  <p className="mt-1.5 text-sm text-muted">
                    {submittedMode === "live_sent"
                      ? "We've sent your Growth & AI System Blueprint to "
                      : "Demo mode: logged blueprint request for "}
                    <span className="text-ink">{contact.trim()}</span>.
                  </p>
                </div>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-accent/30 bg-lime-accent/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lime-accent">
                    <Sparkles className="h-3 w-3" />
                    Free Blueprint
                  </span>
                  <h3
                    id="exit-modal-title"
                    className="mt-4 text-2xl font-extrabold leading-tight text-ink"
                  >
                    Before you go — get our free Content-to-Client Growth Blueprint
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    The exact hook, Reel editing, and DM-conversion framework we use for coaches &amp;
                    business owners.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
                    <div>
                      <label htmlFor="exit-d-contact" className="sr-only">
                        Email or WhatsApp Number
                      </label>
                      <input
                        id="exit-d-contact"
                        type="text"
                        aria-invalid={Boolean(fieldErrors.contact)}
                        aria-describedby={fieldErrors.contact ? "exit-d-contact-err" : undefined}
                        value={contact}
                        onChange={(e) => {
                          setContact(e.target.value);
                          setFieldErrors((p) => ({ ...p, contact: undefined }));
                        }}
                        placeholder="Email or WhatsApp Number"
                        className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
                          fieldErrors.contact
                            ? "border-red-400/80 focus:border-red-400"
                            : "border-white/15 focus:border-lime-accent"
                        }`}
                      />
                      {fieldErrors.contact && (
                        <p id="exit-d-contact-err" role="alert" className="mt-1.5 text-xs text-red-400">
                          {fieldErrors.contact}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="exit-d-handle" className="sr-only">
                        Website or Instagram Handle
                      </label>
                      <input
                        id="exit-d-handle"
                        type="text"
                        aria-invalid={Boolean(fieldErrors.handleOrUrl)}
                        aria-describedby={fieldErrors.handleOrUrl ? "exit-d-handle-err" : undefined}
                        value={handleOrUrl}
                        onChange={(e) => {
                          setHandleOrUrl(e.target.value);
                          setFieldErrors((p) => ({ ...p, handleOrUrl: undefined }));
                        }}
                        placeholder="Website or Instagram Handle"
                        className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
                          fieldErrors.handleOrUrl
                            ? "border-red-400/80 focus:border-red-400"
                            : "border-white/15 focus:border-lime-accent"
                        }`}
                      />
                      {fieldErrors.handleOrUrl && (
                        <p id="exit-d-handle-err" role="alert" className="mt-1.5 text-xs text-red-400">
                          {fieldErrors.handleOrUrl}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs font-medium text-red-400">
                        {submitError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime-accent px-5 py-3 text-sm font-bold text-obsidian transition-colors hover:bg-lime-dark disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Me the Blueprint
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        ))}
    </AnimatePresence>
  );
}
