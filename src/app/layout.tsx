import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Functional Medicine Jacksonville FL | New Life Healthcare",
  description:
    "Family-owned functional medicine clinic in Jacksonville, FL. Holistic doctor specializing in thyroid, hormone imbalance, type 2 diabetes, weight, fatigue, and gut health. Book a free 15-minute call with Dr. Tracy.",
  keywords:
    "functional medicine Jacksonville, holistic doctor Jacksonville, thyroid Jacksonville, hormone doctor Jacksonville FL, functional medicine Ponte Vedra, integrative medicine Jacksonville Beach",
  alternates: { canonical: "https://newlifehealthcare.co/" },
  openGraph: {
    title: "Functional Medicine Jacksonville FL | New Life Healthcare",
    description:
      "Your labs say 'normal.' Your body disagrees. Functional medicine in Jacksonville for the symptoms conventional doctors dismiss. Book a free 15-minute call.",
    type: "website",
    locale: "en_US",
  },
  other: {
    "geo.region": "US-FL",
    "geo.placename": "Jacksonville",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
