import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-light/50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-coachy">
              Coachy
            </Link>
            <p className="mt-3 text-sm text-foreground/50 leading-relaxed">
              AI-native Coaching-Plattform für professionelle Bodybuilding-Coaches im DACH-Raum.
            </p>
          </div>

          {/* Produkt */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Produkt</h4>
            <ul className="space-y-2 text-sm text-foreground/50">
              <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
              <li><Link href="/pricing" className="hover:text-foreground transition-colors">Preise</Link></li>
              <li><Link href="/demo" className="hover:text-foreground transition-colors">Demo anfordern</Link></li>
              <li><a href="#how-it-works" className="hover:text-foreground transition-colors">So funktioniert&apos;s</a></li>
            </ul>
          </div>

          {/* Rechtliches */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-foreground/50">
              <li><Link href="/impressum" className="hover:text-foreground transition-colors">Impressum</Link></li>
              <li><Link href="/datenschutz" className="hover:text-foreground transition-colors">Datenschutz</Link></li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-semibold mb-4 text-sm">Kontakt</h4>
            <ul className="space-y-2 text-sm text-foreground/50">
              <li><a href="mailto:hello@coachy.ai" className="hover:text-foreground transition-colors">hello@coachy.ai</a></li>
              <li><a href="https://twitter.com/coachy_ai" className="hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">Twitter / X</a></li>
              <li><a href="https://instagram.com/coachy_ai" className="hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-foreground/30">
            © {new Date().getFullYear()} Coachy. Alle Rechte vorbehalten.
          </p>
          <p className="text-xs text-foreground/30">
            Made with 🧠 in Deutschland
          </p>
        </div>
      </div>
    </footer>
  );
}