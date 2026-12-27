import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE_META } from "../data/hookline";
import { trackEvent } from "../utils/tracking";

const COOKIE_KEY = "hookline_cookie_consent";

interface CookieAndFooterProps {
  onVisibilityChange?: (visible: boolean) => void;
}

export default function CookieAndFooter({ onVisibilityChange }: CookieAndFooterProps) {
  const [showCookieBar, setShowCookieBar] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_KEY);
    const shouldShow = !saved;
    setShowCookieBar(shouldShow);
    onVisibilityChange?.(shouldShow);
  }, [onVisibilityChange]);

  const handleConsent = (choice: "accepted" | "declined") => {
    localStorage.setItem(COOKIE_KEY, choice);
    setShowCookieBar(false);
    onVisibilityChange?.(false);
    trackEvent("cookie_consent", { choice });
  };

  return (
    <>
      <footer className="border-t border-white/10 bg-obsidian py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-surface font-sans text-xs font-extrabold text-ink">
              H<span className="text-lime-accent">.</span>
            </span>
            <div>
              <p className="font-sans text-sm font-extrabold text-ink">{SITE_META.brandName}</p>
              <p className="text-xs text-muted">{SITE_META.tagline}</p>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted"
          >
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </a>
            ))}
            <a href="#book" className="text-lime-accent transition-opacity hover:opacity-80">
              Book Free Audit
            </a>
          </nav>

          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {SITE_META.brandName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Minimal Cookie Notice Bar — Bottom Left */}
      <AnimatePresence>
        {showCookieBar && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-4 left-4 right-4 z-[60] max-w-sm rounded-xl border border-white/15 bg-surface/95 p-4 shadow-xl backdrop-blur-md sm:right-auto"
            role="region"
            aria-label="Cookie consent notice"
          >
            <p className="text-xs leading-relaxed text-muted">
              We use lightweight cookies to measure analytics and improve your experience on{" "}
              {SITE_META.brandName}.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleConsent("accepted")}
                className="rounded-lg bg-lime-accent px-3.5 py-1.5 text-xs font-bold text-obsidian transition-colors hover:bg-lime-dark"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => handleConsent("declined")}
                className="rounded-lg border border-white/15 bg-obsidian px-3.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
              >
                Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
