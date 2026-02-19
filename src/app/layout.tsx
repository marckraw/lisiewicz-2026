import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Lisiewicz Design | Meble Na Wymiar — Rzemiosło i Drewno",
  description:
    "Lisiewicz Design — unikalne meble na wymiar z najwyższej jakości drewna. Stoły river table z żywicą epoksydową, szafki, drzwi i kompleksowe aranżacje wnętrz. Rzemiosło, pasja, indywidualne podejście.",
  keywords: [
    "meble na wymiar",
    "stół z żywicą epoksydową",
    "river table",
    "meble drewniane",
    "stolarz",
    "Lisiewicz Design",
    "meble na zamówienie",
    "meble z drewna",
    "epoxy table",
    "custom furniture Poland",
  ],
  authors: [{ name: "Hubert Lisiewicz" }],
  openGraph: {
    title: "Lisiewicz Design | Meble Na Wymiar — Rzemiosło i Drewno",
    description:
      "Unikalne meble na wymiar z najwyższej jakości drewna. Stoły river table, szafki, drzwi i aranżacje wnętrz.",
    type: "website",
    locale: "pl_PL",
    siteName: "Lisiewicz Design",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lisiewicz Design | Meble Na Wymiar",
    description:
      "Unikalne meble na wymiar z najwyższej jakości drewna. Stoły river table, szafki, drzwi i aranżacje wnętrz.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
