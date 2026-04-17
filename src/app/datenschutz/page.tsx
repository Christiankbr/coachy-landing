import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Datenschutzerklärung — Coachy",
  description: "Datenschutzerklärung von Coachy — Informationen zum Umgang mit personenbezogenen Daten.",
};

export default function DatenschutzPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 py-24">
          <h1 className="text-3xl sm:text-4xl font-bold mb-8">Datenschutzerklärung</h1>

          <div className="prose prose-invert max-w-none space-y-6 text-foreground/70 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">1. Datenschutz auf einen Blick</h2>
              <h3 className="font-semibold text-foreground/80 mt-4 mb-2">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">2. Verantwortliche Stelle</h2>
              <p>
                Coachy GmbH<br />
                Musterstraße 42<br />
                80331 München<br />
                Deutschland<br /><br />
                E-Mail: hello@coachy.ai<br />
                Telefon: +49 (0) 89 1234567
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">3. Datenerfassung auf dieser Website</h2>
              <h3 className="font-semibold text-foreground/80 mt-4 mb-2">Server-Log-Dateien</h3>
              <p>
                Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind: Browsertyp und Browserversion, verwendetes Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und IP-Adresse.
              </p>
              <h3 className="font-semibold text-foreground/80 mt-4 mb-2">Kontaktformular</h3>
              <p>
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">4. Hosting</h2>
              <p>
                Wir hosten unsere Dienste auf Servern innerhalb der Europäischen Union. Alle Datenverarbeitung erfolgt DSGVO-konform mit angemessenen technischen und organisatorischen Sicherheitsmaßnahmen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">5. Ihre Rechte</h2>
              <p>Sie haben jederzeit das Recht auf:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
                <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
                <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
                <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">6. Cookies</h2>
              <p>
                Diese Website verwendet nur technisch notwendige Cookies, die für den Betrieb der Website erforderlich sind. Es werden keine Tracking- oder Werbe-Cookies gesetzt.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-2">7. Verschlüsselung</h2>
              <p>
                Diese Seite nutzt aus Sicherheitsgründen eine SSL-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von &quot;http://&quot; auf &quot;https://&quot; wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.
              </p>
            </div>
          </div>

          <p className="mt-12 text-sm text-foreground/30">
            Stand: April 2026
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}