import type { Metadata } from "next";
import {
  Syne,
  Plus_Jakarta_Sans,
  IBM_Plex_Mono,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "G. Sham Kumar — Computational Biology & Bio-Systems",
  description:
    "Biotechnology undergraduate advancing into Computational Biology—uniting wet-lab rigor, bio-instrumentation, and computational systems to build translational science with real human impact.",
  keywords: [
    "G. Sham Kumar",
    "Computational Biology",
    "Bio-Systems",
    "Biotechnology",
    "Biomarker Validation",
    "AquaMind",
    "Chennai",
  ],
  openGraph: {
    title: "G. Sham Kumar — Computational Biology & Bio-Systems",
    description:
      "Uniting wet-lab rigor, bio-instrumentation, and computational systems to build translational science with real human impact.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${jakartaSans.variable} ${ibmMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-cyan-500/20">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
