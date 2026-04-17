"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-coachy/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-coachy-light/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-6 text-sm font-medium text-coachy bg-coachy/10 px-4 py-1.5 rounded-full border border-coachy/20">
            AI-native Coaching für den DACH-Raum
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-tight"
        >
          Bodybuilding-Coaching.{" "}
          <span className="text-coachy">Neu definiert.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto"
        >
          Die erste KI-gestützte Plattform für professionelle BB-Coaches.
          Contest-Prep, Macro-Tracking, Check-in-Analyse — alles automatisiert,
          alles DACH-spezifisch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/demo"
            className="bg-coachy hover:bg-coachy-dark text-white font-semibold px-8 py-3.5 rounded-xl text-lg transition-colors shadow-lg shadow-coachy/25"
          >
            Demo starten
          </Link>
          <a
            href="#features"
            className="text-foreground/60 hover:text-foreground font-medium px-8 py-3.5 rounded-xl border border-white/10 hover:border-white/20 transition-colors"
          >
            Mehr erfahren
          </a>
        </motion.div>

        {/* App mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 relative mx-auto max-w-3xl"
        >
          <div className="bg-surface-lighter rounded-2xl border border-white/10 p-6 shadow-2xl shadow-coachy/5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 space-y-3">
                <div className="h-4 bg-coachy/20 rounded w-3/4" />
                <div className="h-3 bg-white/5 rounded w-full" />
                <div className="h-3 bg-white/5 rounded w-5/6" />
                <div className="h-3 bg-white/5 rounded w-2/3" />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="h-20 bg-coachy/10 rounded-lg border border-coachy/20" />
                  <div className="h-20 bg-coachy/10 rounded-lg border border-coachy/20" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-8 bg-white/5 rounded-lg" />
                <div className="h-8 bg-coachy/15 rounded-lg" />
                <div className="h-8 bg-white/5 rounded-lg" />
                <div className="h-8 bg-white/5 rounded-lg" />
                <div className="h-8 bg-coachy/15 rounded-lg" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}