import { z } from "zod";
import { BOTTLENECK_OPTIONS, OTHER_BOTTLENECK_OPTION } from "../data/hookline";

/**
 * Zod v4 validation schemas for Hookline Media lead-capture forms.
 * Note: Uses Zod v4 API (`z.flattenError`, bounded input sizes, strict trims).
 * Client-side validation improves UX; always re-validate server-side in
 * Make / n8n / Zapier or your backend endpoint.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_RE = /^\+?[\d\s().-]{7,20}$/;
const HANDLE_OR_DOMAIN_RE = /^(?:@[a-zA-Z0-9._]{2,30}|(?:https?:\/\/)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s]*)?)$/;

function isValidEmailOrWhatsApp(value: string): boolean {
  const trimmed = value.trim();
  if (EMAIL_RE.test(trimmed)) return true;
  if (!PHONE_DIGITS_RE.test(trimmed)) return false;
  const digitCount = trimmed.replace(/\D/g, "").length;
  return digitCount >= 7 && digitCount <= 15;
}

function isValidProfileOrEmpty(value: string): boolean {
  const trimmed = value.trim();
  if (trimmed === "") return true;
  return HANDLE_OR_DOMAIN_RE.test(trimmed);
}

export const BookingFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { error: "Please enter at least 2 characters for your name." })
      .max(100, { error: "Name must be 100 characters or fewer." }),
    contact: z
      .string()
      .trim()
      .min(5, { error: "Enter a valid email address or WhatsApp number." })
      .max(120, { error: "Contact details must be 120 characters or fewer." })
      .refine(isValidEmailOrWhatsApp, {
        error: "Use a valid email (e.g., you@brand.com) or WhatsApp number (7–15 digits).",
      }),
    profile: z
      .string()
      .trim()
      .max(200, { error: "URL or handle must be 200 characters or fewer." })
      .refine(isValidProfileOrEmpty, {
        error: "Enter an @handle, domain, or full https:// URL (or leave blank).",
      }),
    bottleneck: z.enum(BOTTLENECK_OPTIONS, {
      error: "Select your primary growth bottleneck.",
    }),
    customBottleneck: z
      .string()
      .trim()
      .max(240, { error: "Please keep your description under 240 characters." }),
  })
  .superRefine((data, ctx) => {
    if (data.bottleneck === OTHER_BOTTLENECK_OPTION && data.customBottleneck.length < 3) {
      ctx.addIssue({
        code: "custom",
        path: ["customBottleneck"],
        message: "Please briefly describe your main bottleneck (at least 3 characters).",
      });
    }
  });

export type BookingFormValues = z.infer<typeof BookingFormSchema>;
export type BookingFieldErrors = Partial<Record<keyof BookingFormValues, string>>;

export const ExitLeadSchema = z.object({
  contact: z
    .string()
    .trim()
    .min(5, { error: "Enter a valid email address or WhatsApp number." })
    .max(120, { error: "Contact details must be 120 characters or fewer." })
    .refine(isValidEmailOrWhatsApp, {
      error: "Use a valid email or WhatsApp number (7–15 digits).",
    }),
  handleOrUrl: z
    .string()
    .trim()
    .max(200, { error: "URL or handle must be 200 characters or fewer." })
    .refine(isValidProfileOrEmpty, {
      error: "Enter an @handle or website URL (or leave blank).",
    }),
  source: z.enum(["desktop_exit_intent", "mobile_bottom_sheet"]),
});

export type ExitLeadValues = z.infer<typeof ExitLeadSchema>;
export type ExitLeadFieldErrors = Partial<Record<"contact" | "handleOrUrl", string>>;

/** Extract the first readable message per field using Zod v4 `z.flattenError`. */
export function getFirstFieldErrors<T extends z.ZodType>(
  error: z.ZodError<z.output<T>>
): Record<string, string> {
  const flat = z.flattenError(error);
  const result: Record<string, string> = {};
  for (const [key, messages] of Object.entries(flat.fieldErrors)) {
    const list = messages as string[] | undefined;
    if (list && list.length > 0) {
      result[key] = list[0];
    }
  }
  return result;
}
