import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preise — Coachy",
  description:
    "Transparente Preise für Coachy: Starter kostenlos, Pro ab 49€/Monat, Business ab 99€/Monat, White-Label ab 249€/Monat. Keine versteckten Kosten.",
};

import Pricing from "@/components/Pricing";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Pricing />
      </main>
      <Footer />
    </>
  );
}