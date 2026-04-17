import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coachy — AI-native Coaching Plattform für Pro-BB-Coaches",
  description:
    "Die erste KI-gestützte Coaching-Plattform für professionelle Bodybuilding-Coaches im DACH-Raum. AI Check-in Analyse, Contest-Prep Builder, White-Label App — alles aus einer Hand.",
  keywords: [
    "Bodybuilding Coaching",
    "AI Coaching Plattform",
    "Contest Prep",
    "Bodybuilding Coach DACH",
    "Macro Tracking",
    "White Label Fitness App",
    "KI Coaching",
  ],
  openGraph: {
    title: "Coachy — AI-native Coaching Plattform für Pro-BB-Coaches",
    description:
      "Die erste KI-gestützte Coaching-Plattform für professionelle Bodybuilding-Coaches im DACH-Raum.",
    type: "website",
    locale: "de_DE",
    url: "https://coachy.ai",
    siteName: "Coachy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Coachy — AI-native Coaching Plattform",
    description:
      "KI-gestützte Coaching-Plattform für professionelle Bodybuilding-Coaches im DACH-Raum.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Coachy",
              applicationCategory: "HealthApplication",
              operatingSystem: "Web, iOS, Android",
              description:
                "KI-gestützte Coaching-Plattform für professionelle Bodybuilding-Coaches im DACH-Raum.",
              offers: {
                "@type": "AggregateOffer",
                lowPrice: "0",
                highPrice: "79",
                priceCurrency: "EUR",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-foreground">
        {children}
      </body>
    </html>
  );
}