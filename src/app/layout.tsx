import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

const GOOGLE_FONTS_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={GOOGLE_FONTS_STYLESHEET} />
      </head>
      <body className="min-h-screen antialiased selection:bg-cyan-500/20">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
