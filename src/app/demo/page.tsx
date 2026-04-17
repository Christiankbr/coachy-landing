"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DemoPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    athletes: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // In production: POST to Supabase
    console.log("Demo request:", form);
    setSubmitted(true);
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen flex items-center">
        <div className="max-w-2xl mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl sm:text-4xl font-bold">
              Demo <span className="text-coachy">anfordern</span>
            </h1>
            <p className="mt-4 text-foreground/60">
              Erlebe Coachy live. Wir melden uns innerhalb von 24 Stunden.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center bg-coachy/10 border border-coachy/30 rounded-2xl p-8"
            >
              <span className="text-4xl">✅</span>
              <h2 className="mt-4 text-xl font-semibold">Anfrage gesendet!</h2>
              <p className="mt-2 text-foreground/60">
                Wir melden uns innerhalb von 24 Stunden bei dir.
              </p>
              <Link
                href="/"
                className="mt-6 inline-block text-coachy hover:text-coachy-light transition-colors"
              >
                Zurück zur Startseite
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-surface-light border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-coachy transition-colors"
                  placeholder="Max Mustermann"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  E-Mail
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-surface-light border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-coachy transition-colors"
                  placeholder="max@beispiel.de"
                />
              </div>
              <div>
                <label htmlFor="athletes" className="block text-sm font-medium mb-2">
                  Anzahl Athleten
                </label>
                <select
                  id="athletes"
                  value={form.athletes}
                  onChange={(e) => setForm({ ...form, athletes: e.target.value })}
                  className="w-full bg-surface-light border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-coachy transition-colors"
                >
                  <option value="">Bitte wählen</option>
                  <option value="1-3">1–3</option>
                  <option value="4-10">4–10</option>
                  <option value="11-30">11–30</option>
                  <option value="31-100">31–100</option>
                  <option value="100+">100+</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Nachricht (optional)
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-surface-light border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder-foreground/30 focus:outline-none focus:border-coachy transition-colors resize-none"
                  placeholder="Erzähl uns von deinem Coaching-Setup..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-coachy hover:bg-coachy-dark text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-coachy/25"
              >
                Demo anfordern
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}