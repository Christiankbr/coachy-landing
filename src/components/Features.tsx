"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "🧠",
    title: "AI Check-in Analyse",
    description:
      "Automatische Auswertung von Check-in-Fotos und -Daten. KI erkennt Fortschritt, Plateaus und empfiehlt Anpassungen — in Sekunden, nicht Stunden.",
  },
  {
    icon: "🏆",
    title: "Contest-Prep Builder",
    description:
      "Phasen-basierter Contest-Vorbereitungsworkflow mit KI-gestützter Peak-Week-Planung. IFBB, DBFV, NAC — alle DACH-Verbände integriert.",
  },
  {
    icon: "🎨",
    title: "White-Label App",
    description:
      "Dein Branding, deine App. Athleten sehen deinen Namen, dein Logo, deine Farben. Coachy läuft unsichtbar im Hintergrund.",
  },
  {
    icon: "📊",
    title: "Macro-Tracking",
    description:
      "Integriertes Macro- und Kcal-Tracking für deine Athleten. Keine Drittanbieter-Apps mehr — alles in einer Plattform.",
  },
  {
    icon: "💬",
    title: "Messenger",
    description:
      "Direkte Kommunikation mit Athleten über die App. Check-in-Erinnerungen, Feedback, Motivation — alles kanalisiert.",
  },
  {
    icon: "🇩🇪",
    title: "DACH-spezifisch",
    description:
      "Deutsche Sprache, DACH-Verbände, europäische Datenschutzgesetze (DSGVO). Gebaut für den Markt, den du bedienst.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            Alles, was du brauchst.{" "}
            <span className="text-coachy">Nichts, was du nicht brauchst.</span>
          </h2>
          <p className="mt-4 text-foreground/60 max-w-2xl mx-auto">
            Sechs Kernfunktionen, die deinen Coaching-Alltag transformieren — von
            KI-Analyse bis DSGVO-Konformität.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-surface-light hover:bg-surface-lighter rounded-xl border border-white/5 hover:border-coachy/30 p-6 transition-all duration-300"
            >
              <span className="text-3xl">{f.icon}</span>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-foreground/60 leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}