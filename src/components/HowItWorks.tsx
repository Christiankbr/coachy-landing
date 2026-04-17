"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Coach registriert sich",
    description:
      "Erstelle dein Konto, konfiguriere dein Branding und lade deine Athleten ein — in unter 10 Minuten.",
  },
  {
    step: "02",
    title: "Athlet lädt die App",
    description:
      "Deine Athleten bekommen eine personalisierte App mit deinem Branding. Check-ins, Macros, Messenger — alles integriert.",
  },
  {
    step: "03",
    title: "KI unterstützt dich",
    description:
      "Coachy analysiert Check-ins, schlägt Makro-Anpassungen vor, erstellt Contest-Prep-Pläne und warnt bei Plateaus. Du entscheidest.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 bg-surface-light/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            So funktioniert&apos;s
          </h2>
          <p className="mt-4 text-foreground/60">
            Drei Schritte. Kein Chaos. Alles automatisiert.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex gap-6 items-start"
            >
              <span className="flex-shrink-0 w-14 h-14 bg-coachy/10 border border-coachy/30 rounded-xl flex items-center justify-center text-coachy font-bold text-lg">
                {s.step}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-foreground/60 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}