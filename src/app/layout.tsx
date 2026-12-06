import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-cyan-500/20">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
