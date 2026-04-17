"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Für wen ist Coachy gedacht?",
    a: "Coachy ist speziell für professionelle und semi-professionelle Bodybuilding-Coaches im DACH-Raum (Deutschland, Österreich, Schweiz) entwickelt. Ob Einzelcoach oder Team — die Plattform skaliert mit dir.",
  },
  {
    q: "Brauche ich technisches Vorwissen?",
    a: "Nein. Coachy ist so gebaut, dass du ohne technische Kenntnisse loslegen kannst. Account erstellen, Branding anpassen, Athleten einladen — fertig.",
  },
  {
    q: "Wie funktioniert die AI Check-in Analyse?",
    a: "Athleten laden Fotos und Daten hoch. Coachys KI analysiert visuellen Fortschritt, Gewichtsentwicklung, Makro-Adhärenz und mehr, und erstellt Handlungsempfehlungen. Du bestätigst oder passt an.",
  },
  {
    q: "Welche DACH-Verbände werden unterstützt?",
    a: "Aktuell: IFBB Pro DACH, DBFV, NAC, ÖEVBF und SFSB. Der Contest-Prep Builder enthält phasenspezifische Templates für jeden Verband.",
  },
  {
    q: "Ist Coachy DSGVO-konform?",
    a: "Ja. Alle Daten werden auf EU-Servern verarbeitet. Wir bieten DPA (Data Processing Agreement), Verschlüsselung at-rest und in-transit, und vollständige Audit-Trails.",
  },
  {
    q: "Kann ich Coachy mit meinem eigenen Branding nutzen?",
    a: "Ab dem Pro-Tarif: Ja. White-Label-App mit deinem Logo, deinen Farben, deinem Namen. Deine Athleten sehen Coachy nicht — sie sehen deine App.",
  },
  {
    q: "Was passiert, wenn ich mehr als 100 Athleten habe?",
    a: "Kontaktiere uns für Enterprise-Pricing. Wir bauen maßgeschneiderte Lösungen für große Teams und Verbände.",
  },
  {
    q: "Kann ich jederzeit kündigen?",
    a: "Ja. Monatliche Kündigung, keine Mindestlaufzeit. Deine Daten kannst du jederzeit exportieren.",
  },
  {
    q: "Gibt es eine kostenlose Testphase?",
    a: "Der Starter-Tarif ist dauerhaft kostenlos (bis 3 Athleten). Pro und Business kannst du 14 Tage kostenlos testen.",
  },
  {
    q: "Wie unterscheidet sich Coachy von Trainerize & Co.?",
    a: "Coachy ist von Grund auf KI-native — nicht nachträglich angebaut. Wir fokussieren exklusiv auf Bodybuilding/Contest-Prep im DACH-Raum, mit verbandspezifischen Workflows und DSGVO-First-Architektur.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/5">
      <button
        className="w-full flex items-center justify-between py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium pr-4">{q}</span>
        <svg
          className={`w-5 h-5 text-foreground/40 flex-shrink-0 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-foreground/60 leading-relaxed">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            Häufige Fragen
          </h2>
          <p className="mt-4 text-foreground/60">
            Alles, was du wissen musst — kompakt beantwortet.
          </p>
        </motion.div>

        <div>
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}