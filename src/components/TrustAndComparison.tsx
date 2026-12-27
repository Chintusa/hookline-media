import { motion } from "framer-motion";
import { XCircle, CheckCircle2 } from "lucide-react";
import { TRUST_METRICS, COMPARISON_LISTS } from "../data/hookline";

export default function TrustAndComparison() {
  return (
    <>
      {/* 3. Trust / Metrics Strip */}
      <section className="border-b border-white/10 bg-surface/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x">
          {TRUST_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-8 text-center lg:px-6"
            >
              <div className="font-sans text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted sm:text-sm sm:normal-case sm:tracking-normal">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Problem vs Solution Comparison */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">
              Why Most Profiles Stay Invisible
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink sm:text-5xl">
              Random posts feed the algorithm. Strategic content wins clients.
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Inconsistent posting and unreliable editors waste your time. A structured content
              engine builds authority, saves 15+ hours a week, and brings enquiries to you.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-red-500/20 bg-surface p-7 sm:p-9"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
                The Fragmented Way
              </span>
              <h3 className="mt-4 text-2xl font-bold text-ink">
                Guessing trends &amp; inconsistent posting
              </h3>
              <ul className="mt-6 space-y-4">
                {COMPARISON_LISTS.fragmented.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted sm:text-base">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400/80" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-lime-accent/35 bg-surface p-7 sm:p-9"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime-accent/10 blur-3xl" />
              <span className="inline-flex items-center gap-2 rounded-full border border-lime-accent/30 bg-lime-accent/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-accent">
                The Hookline Media Way
              </span>
              <h3 className="mt-4 text-2xl font-bold text-ink">
                One done-for-you social growth partner
              </h3>
              <ul className="relative mt-6 space-y-4">
                {COMPARISON_LISTS.hooklineWay.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink/90 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
