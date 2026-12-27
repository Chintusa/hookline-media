import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X, Loader2 } from "lucide-react";
import { BOTTLENECK_OPTIONS, OTHER_BOTTLENECK_OPTION } from "../data/hookline";
import {
  BookingFormSchema,
  getFirstFieldErrors,
  type BookingFieldErrors,
} from "../schemas/forms";
import { handleBookingSubmit, type SubmitResult } from "../utils/tracking";
import { useModalA11y } from "../hooks/useModalA11y";

function BookingForm({
  onSuccess,
  compact = false,
}: {
  onSuccess?: () => void;
  compact?: boolean;
}) {
  const prefix = compact ? "m" : "b";
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [profile, setProfile] = useState("");
  const [bottleneck, setBottleneck] = useState<string>(BOTTLENECK_OPTIONS[0]);
  const [customBottleneck, setCustomBottleneck] = useState("");
  const isOtherSelected = bottleneck === OTHER_BOTTLENECK_OPTION;
  const [fieldErrors, setFieldErrors] = useState<BookingFieldErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);

  const clearFieldError = (field: keyof BookingFieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const parsed = BookingFormSchema.safeParse({
      name,
      contact,
      profile,
      bottleneck,
      customBottleneck: isOtherSelected ? customBottleneck : "",
    });

    if (!parsed.success) {
      setFieldErrors(getFirstFieldErrors(parsed.error) as BookingFieldErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const response = await handleBookingSubmit(parsed.data);
      if (!response.ok) {
        setSubmitError(response.error || "Could not submit your request. Please retry.");
        return;
      }
      setResult(response);
      onSuccess?.();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center justify-center rounded-xl border border-lime-accent/35 bg-obsidian/80 p-8 text-center"
      >
        <CheckCircle2 className="h-10 w-10 text-lime-accent" />
        <h3 className="mt-4 text-xl font-bold text-ink">Audit Request Received</h3>
        <p className="mt-2 max-w-md text-sm text-muted">
          Thanks, <span className="text-ink">{name.trim()}</span>. Your Growth Audit request is
          confirmed for <span className="text-ink">{contact.trim()}</span>.
        </p>
        <p className="mt-4 rounded-md border border-white/10 bg-surface px-3 py-1.5 font-mono text-[11px] text-muted">
          {result.mode === "live_sent"
            ? `Ref ID: ${result.eventId.slice(0, 8)}`
            : "Demo mode — set VITE_BOOKING_WEBHOOK_URL to connect Make / n8n / Zapier."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3.5" : "space-y-4"} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-name`} className="mb-1.5 block text-xs font-semibold text-ink">
            Name *
          </label>
          <input
            id={`${prefix}-name`}
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${prefix}-name-err` : undefined}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearFieldError("name");
            }}
            placeholder="Alex Morgan"
            className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
              fieldErrors.name
                ? "border-red-400/80 focus:border-red-400"
                : "border-white/15 focus:border-lime-accent"
            }`}
          />
          {fieldErrors.name && (
            <p id={`${prefix}-name-err`} role="alert" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${prefix}-contact`}
            className="mb-1.5 block text-xs font-semibold text-ink"
          >
            Email or WhatsApp *
          </label>
          <input
            id={`${prefix}-contact`}
            type="text"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.contact)}
            aria-describedby={fieldErrors.contact ? `${prefix}-contact-err` : undefined}
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              clearFieldError("contact");
            }}
            placeholder="you@domain.com / +1..."
            className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
              fieldErrors.contact
                ? "border-red-400/80 focus:border-red-400"
                : "border-white/15 focus:border-lime-accent"
            }`}
          />
          {fieldErrors.contact && (
            <p id={`${prefix}-contact-err`} role="alert" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.contact}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${prefix}-profile`} className="mb-1.5 block text-xs font-semibold text-ink">
          Website or Instagram Handle
        </label>
        <input
          id={`${prefix}-profile`}
          type="text"
          aria-invalid={Boolean(fieldErrors.profile)}
          aria-describedby={fieldErrors.profile ? `${prefix}-profile-err` : undefined}
          value={profile}
          onChange={(e) => {
            setProfile(e.target.value);
            clearFieldError("profile");
          }}
          placeholder="@yourhandle or https://..."
          className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
            fieldErrors.profile
              ? "border-red-400/80 focus:border-red-400"
              : "border-white/15 focus:border-lime-accent"
          }`}
        />
        {fieldErrors.profile && (
          <p id={`${prefix}-profile-err`} role="alert" className="mt-1.5 text-xs text-red-400">
            {fieldErrors.profile}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${prefix}-bottleneck`}
          className="mb-1.5 block text-xs font-semibold text-ink"
        >
          Main Bottleneck
        </label>
        <select
          id={`${prefix}-bottleneck`}
          aria-invalid={Boolean(fieldErrors.bottleneck)}
          aria-describedby={fieldErrors.bottleneck ? `${prefix}-bottleneck-err` : undefined}
          value={bottleneck}
          onChange={(e) => {
            const nextValue = e.target.value;
            setBottleneck(nextValue);
            clearFieldError("bottleneck");
            if (nextValue !== OTHER_BOTTLENECK_OPTION) {
              setCustomBottleneck("");
              clearFieldError("customBottleneck");
            }
          }}
          className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink focus:outline-none ${
            fieldErrors.bottleneck
              ? "border-red-400/80 focus:border-red-400"
              : "border-white/15 focus:border-lime-accent"
          }`}
        >
          {BOTTLENECK_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-obsidian text-ink">
              {opt}
            </option>
          ))}
        </select>
        {fieldErrors.bottleneck && (
          <p id={`${prefix}-bottleneck-err`} role="alert" className="mt-1.5 text-xs text-red-400">
            {fieldErrors.bottleneck}
          </p>
        )}
      </div>

      <AnimatePresence initial={false}>
        {isOtherSelected && (
          <motion.div
            key="custom-bottleneck-field"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-0.5">
              <label
                htmlFor={`${prefix}-custom-bottleneck`}
                className="mb-1.5 block text-xs font-semibold text-ink"
              >
                Describe Your Main Bottleneck *
              </label>
              <input
                id={`${prefix}-custom-bottleneck`}
                type="text"
                required
                aria-invalid={Boolean(fieldErrors.customBottleneck)}
                aria-describedby={
                  fieldErrors.customBottleneck ? `${prefix}-custom-bottleneck-err` : undefined
                }
                value={customBottleneck}
                onChange={(e) => {
                  setCustomBottleneck(e.target.value);
                  clearFieldError("customBottleneck");
                }}
                placeholder="Tell us what's slowing down your leads or growth..."
                className={`w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:outline-none ${
                  fieldErrors.customBottleneck
                    ? "border-red-400/80 focus:border-red-400"
                    : "border-white/15 focus:border-lime-accent"
                }`}
              />
              {fieldErrors.customBottleneck && (
                <p
                  id={`${prefix}-custom-bottleneck-err`}
                  role="alert"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {fieldErrors.customBottleneck}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs font-medium text-red-400"
        >
          {submitError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime-accent px-6 py-3.5 text-sm font-bold text-obsidian transition-all hover:bg-lime-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Request...
          </>
        ) : (
          <>
            Book Your Free Growth Audit
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}

export default function BookingSection() {
  return (
    <section id="book" className="defer-render border-t border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-7 sm:p-12">
          <div className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-45" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime-accent/10 blur-3xl" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
                Free Growth Audit
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
                Ready to install your growth system?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Share your profile and biggest bottleneck. We&apos;ll map out exactly where views,
                search traffic, and DM leads are leaking—and show how our 4-in-1 system closes the
                gap.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-ink/90">
                <li>• Zero hard pitch or bloated decks</li>
                <li>• Actionable profile, hook &amp; Reel conversion audit</li>
                <li>• Tailored 30-day content roadmap for your offer</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian/80 p-6 lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BookingModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const modalRef = useModalA11y<HTMLDivElement>(isOpen, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-surface p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking modal"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-obsidian text-ink transition-colors hover:border-lime-accent/60 hover:text-lime-accent"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              Free Growth Audit
            </p>
            <h3 id="booking-modal-title" className="mt-2 text-2xl font-extrabold text-ink">
              Ready to install your growth system?
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Tell us where leads stall—we&apos;ll send back a custom roadmap.
            </p>
            <div className="mt-5">
              <BookingForm compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
