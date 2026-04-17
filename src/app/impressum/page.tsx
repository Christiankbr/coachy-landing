import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Impressum — Coachy",
  description: "Impressum von Coachy — AI-native Coaching Plattform für Pro-BB-Coaches.",
};

export default function ImpressumPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-24">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8">Impressum</h1>

          <div className="prose prose-invert max-w-none space-y-6 text-foreground/70 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Angaben gemäß § 5 TMG</h2>
              <p>
                Coachy GmbH<br />
                Musterstraße 42<br />
                80331 München<br />
                Deutschland
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Vertreten durch</h2>
              <p>Geschäftsführer: Christian [Nachname]</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Kontakt</h2>
              <p>
                E-Mail: hello@coachy.ai<br />
                Telefon: +49 (0) 89 1234567
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Registereintrag</h2>
              <p>
                Eintragung im Handelsregister<br />
                Registergericht: Amtsgericht München<br />
                Registernummer: HRB 123456
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Umsatzsteuer-ID</h2>
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:<br />
                DE 123456789
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
              <p>
                Christian [Nachname]<br />
                Musterstraße 42<br />
                80331 München
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Streitschlichtung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{" "}
                <a href="https://ec.europa.eu/consumers/odr" className="text-coachy hover:text-coachy-light" target="_blank" rel="noopener noreferrer">
                  https://ec.europa.eu/consumers/odr
                </a>
                . Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}