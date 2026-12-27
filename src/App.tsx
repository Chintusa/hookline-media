import { useState, lazy, Suspense, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustAndComparison from "./components/TrustAndComparison";
import FourPillarSystem from "./components/FourPillarSystem";
import CookieAndFooter from "./components/CookieAndFooter";

// Code-split below-the-fold sections & overlays to shrink initial JS payload
const BeforeAfterShowcase = lazy(() => import("./components/BeforeAfterShowcase"));
const SamplesGallery = lazy(() => import("./components/SamplesGallery"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const ProcessAndFaq = lazy(() => import("./components/ProcessAndFaq"));
const BookingSection = lazy(() => import("./components/BookingSection"));
const BookingModal = lazy(() =>
  import("./components/BookingSection").then((m) => ({ default: m.BookingModal }))
);
const ExitIntentPopup = lazy(() => import("./components/ExitIntentPopup"));

function SectionFallback() {
  return <div className="h-48 w-full border-t border-white/10 bg-obsidian" aria-hidden="true" />;
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);

  const openBooking = useCallback((_source: string) => {
    setBookingOpen(true);
  }, []);

  const handleCookieVisibility = useCallback((visible: boolean) => {
    setCookieBannerVisible(visible);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-obsidian text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-lime-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <Navbar onOpenBooking={openBooking} />

        <main id="main-content">
          <Hero onOpenBooking={openBooking} />
          <TrustAndComparison />
          <FourPillarSystem onOpenBooking={openBooking} />

          <Suspense fallback={<SectionFallback />}>
            <BeforeAfterShowcase onOpenBooking={openBooking} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <SamplesGallery onOpenBooking={openBooking} />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Testimonials />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ProcessAndFaq />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <BookingSection />
          </Suspense>
        </main>

        <CookieAndFooter onVisibilityChange={handleCookieVisibility} />

        {bookingOpen && (
          <Suspense fallback={null}>
            <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
          </Suspense>
        )}

        <Suspense fallback={null}>
          <ExitIntentPopup cookieBannerVisible={cookieBannerVisible} />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
