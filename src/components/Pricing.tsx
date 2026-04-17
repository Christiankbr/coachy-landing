"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    price: "0",
    period: "für immer",
    description: "Perfekt zum Starten und Testen.",
    features: [
      "Bis zu 3 Athleten",
      "AI Check-in Analyse (Basic)",
      "Macro-Tracking",
      "Messenger",
      "Coachy Branding",
    ],
    cta: "Kostenlos starten",
    highlight: false,
  },
  {
    name: "Pro",
    price: "49",
    period: "/Monat",
    description: "Für ambitionierte Coaches mit wachsendem Kader.",
    features: [
      "Bis zu 30 Athleten",
      "AI Check-in Analyse (Pro)",
      "White-Label Subdomain",
      "Contest-Prep Builder",
      "Custom Check-ins",
      "Macro-Tracking",
      "Messenger",
    ],
    cta: "Pro wählen",
    highlight: true,
  },
  {
    name: "Business",
    price: "99",
    period: "/Monat",
    description: "Für Vollzeit-Coaches und Teams.",
    features: [
      "Bis zu 100 Athleten",
      "Alle Pro-Features",
      "Priority Support",
      "API-Zugang",
      "Mahlzeiten-Tracking",
      "Custom Integrationen",
    ],
    cta: "Business wählen",
    highlight: false,
  },
  {
    name: "White-Label",
    price: "249",
    period: "/Monat",
    description: "Branded App für Elite-Coaches.",
    features: [
      "Unbegrenzte Athleten",
      "Alle Business-Features",
      "Eigene App (Branded)",
      "Custom Domain",
      "Dediziertes Onboarding",
      "Setup-Fee: €999 einmalig",
    ],
    cta: "White-Label wählen",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            Transparente Preise.{" "}
            <span className="text-coachy">Keine Überraschungen.</span>
          </h2>
          <p className="mt-4 text-foreground/60">
            Starte kostenlos. Skaliere wenn du bereit bist.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-8 border ${
                t.highlight
                  ? "bg-coachy/10 border-coachy/40 shadow-lg shadow-coachy/10"
                  : "bg-surface-light border-white/5"
              }`}
            >
              {t.highlight && (
                <span className="inline-block mb-4 text-xs font-semibold text-coachy bg-coachy/20 px-3 py-1 rounded-full">
                  Beliebteste Wahl
                </span>
              )}
              <h3 className="text-xl font-bold">{t.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-bold">€{t.price}</span>
                <span className="text-foreground/50 text-sm">{t.period}</span>
              </div>
              <p className="mt-3 text-sm text-foreground/60">{t.description}</p>
              <ul className="mt-6 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <svg
                      className="w-5 h-5 text-coachy flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className={`mt-8 block text-center font-semibold py-3 rounded-xl transition-colors ${
                  t.highlight
                    ? "bg-coachy hover:bg-coachy-dark text-white shadow-lg shadow-coachy/25"
                    : "bg-white/5 hover:bg-white/10 text-foreground border border-white/10"
                }`}
              >
                {t.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}