import type { BookingFormValues, ExitLeadValues } from "../schemas/forms";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Push custom analytics events to dataLayer (GTM) and gtag (GA4).
 * Examples:
 * - trackEvent('cta_click', { location: 'hero_primary', label: 'Book Your Free Growth Audit' })
 * - trackEvent('sample_viewed', { sampleId: 'sample-reel-1', category: 'Short-Form Edits' })
 * - trackEvent('exit_popup_shown', { device: 'desktop' })
 * - trackEvent('faq_opened', { index: 1, question: '...' })
 */
export function trackEvent(eventName: string, data: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...data,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, data);
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug("[Hookline Analytics]", eventName, data);
  }
}

/**
 * =====================================================================
 * ZAPIER / MAKE / n8n / GOOGLE SHEETS WEBHOOK DELIVERY PATTERNS
 * ---------------------------------------------------------------------
 * Recommended downstream scenario setup (prevents duplicates & wasted ops):
 *   1. Custom Webhook trigger receives this JSON envelope.
 *   2. Lookup `event_id` in your Sheet / Airtable / CRM (unique claim).
 *   3. Filter: Only continue if `event_id` has NOT been processed yet.
 *      (Prevents race duplicates if a client or network retries.)
 *   4. Transform/normalize fields early (lowercase email, trim phone).
 *   5. Attach an Error Handler route (Break / Log & Alert) so failing
 *      downstream apps don't trigger Zapier's 95% auto-disable threshold.
 *   6. Never rely on rollback for emails/SMS — mark state before sending.
 *
 * How to connect live endpoints:
 *   Option A (Recommended): Add to `.env` or Vercel Environment Variables:
 *     VITE_BOOKING_WEBHOOK_URL=https://hook.us1.make.com/YOUR_BOOKING_ID
 *     VITE_EXIT_LEAD_WEBHOOK_URL=https://hook.us1.make.com/YOUR_BLUEPRINT_ID
 *   Option B: Paste your URL directly into the fallback strings below.
 *   (Note: Zapier / Make / n8n webhook URLs in client JS are publicly
 *   visible; validate payload size, origin, and rate limits server-side.)
 * =====================================================================
 */
const BOOKING_WEBHOOK_URL: string =
  import.meta.env.VITE_BOOKING_WEBHOOK_URL || "";
const EXIT_LEAD_WEBHOOK_URL: string =
  import.meta.env.VITE_EXIT_LEAD_WEBHOOK_URL || "";

const WEBHOOK_TIMEOUT_MS = 8000;
const MAX_RETRY_ATTEMPTS = 2;

export interface WebhookEnvelope<T> {
  schema_version: "1.0";
  event_id: string;
  event_type: "audit_booking" | "exit_blueprint_lead";
  submitted_at: string;
  page_url: string;
  utm: {
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
  };
  data: T;
}

export interface SubmitResult {
  ok: boolean;
  mode: "live_sent" | "demo_mode";
  eventId: string;
  error?: string;
}

function createEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `hl_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function readUtmParams(): WebhookEnvelope<unknown>["utm"] {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") || undefined,
    medium: params.get("utm_medium") || undefined,
    campaign: params.get("utm_campaign") || undefined,
    content: params.get("utm_content") || undefined,
    term: params.get("utm_term") || undefined,
  };
}

function buildEnvelope<T>(
  eventType: WebhookEnvelope<T>["event_type"],
  data: T
): WebhookEnvelope<T> {
  return {
    schema_version: "1.0",
    event_id: createEventId(),
    event_type: eventType,
    submitted_at: new Date().toISOString(),
    page_url: typeof window !== "undefined" ? window.location.href : "",
    utm: readUtmParams(),
    data,
  };
}

/**
 * Bounded POST with timeout + exponential backoff & jitter.
 * Retries only transient failures (network errors, HTTP 429, 5xx).
 * Does NOT retry 4xx errors so Zap/Make quotas aren't burned on bad input.
 */
async function postWebhookWithRetry<T>(
  url: string,
  envelope: WebhookEnvelope<T>
): Promise<SubmitResult> {
  if (!url.trim()) {
    // Explicit demo mode when no webhook endpoint is configured yet
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { ok: true, mode: "demo_mode", eventId: envelope.event_id };
  }

  let lastError = "Could not reach our server. Please try again.";

  for (let attempt = 0; attempt <= MAX_RETRY_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Idempotency-Key": envelope.event_id,
        },
        body: JSON.stringify(envelope),
        signal: controller.signal,
      });

      window.clearTimeout(timer);

      if (response.ok) {
        return { ok: true, mode: "live_sent", eventId: envelope.event_id };
      }

      // Stop immediately on non-retryable 4xx (except 429 rate limit)
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        return {
          ok: false,
          mode: "live_sent",
          eventId: envelope.event_id,
          error: "Submission could not be accepted. Please verify your details.",
        };
      }

      lastError = `Temporary server error (${response.status}). Please retry.`;
    } catch (err) {
      window.clearTimeout(timer);
      lastError =
        err instanceof DOMException && err.name === "AbortError"
          ? "Request timed out. Please check your connection and retry."
          : "Network error while sending request. Please try again.";
    }

    if (attempt < MAX_RETRY_ATTEMPTS) {
      const backoffMs = 400 * 2 ** attempt + Math.floor(Math.random() * 200);
      await new Promise((resolve) => setTimeout(resolve, backoffMs));
    }
  }

  return {
    ok: false,
    mode: "live_sent",
    eventId: envelope.event_id,
    error: lastError,
  };
}

/**
 * Webhook-ready handler for Exit-Intent Lead Capture submissions.
 */
export async function handleExitLeadSubmit(payload: ExitLeadValues): Promise<SubmitResult> {
  const envelope = buildEnvelope("exit_blueprint_lead", {
    contact: payload.contact,
    handle_or_url: payload.handleOrUrl || "",
    source: payload.source,
  });

  trackEvent("exit_popup_submitted", {
    source: payload.source,
    hasHandle: Boolean(payload.handleOrUrl),
    mode: EXIT_LEAD_WEBHOOK_URL ? "live" : "demo",
  });

  return postWebhookWithRetry(EXIT_LEAD_WEBHOOK_URL, envelope);
}

/**
 * Webhook-ready handler for Growth Audit booking form submissions.
 */
export async function handleBookingSubmit(payload: BookingFormValues): Promise<SubmitResult> {
  const effectiveBottleneck =
    payload.bottleneck === "Other" && payload.customBottleneck
      ? `Other: ${payload.customBottleneck}`
      : payload.bottleneck;

  const envelope = buildEnvelope("audit_booking", {
    name: payload.name,
    contact: payload.contact,
    profile: payload.profile || "",
    bottleneck: payload.bottleneck,
    custom_bottleneck: payload.bottleneck === "Other" ? payload.customBottleneck : "",
    effective_bottleneck: effectiveBottleneck,
  });

  trackEvent("audit_booking_submitted", {
    bottleneck: payload.bottleneck,
    isCustomBottleneck: payload.bottleneck === "Other",
    mode: BOOKING_WEBHOOK_URL ? "live" : "demo",
  });

  return postWebhookWithRetry(BOOKING_WEBHOOK_URL, envelope);
}
