import type { Metadata, Viewport } from "next";
import { Anek_Telugu, Gurajada } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";

const anek = Anek_Telugu({
  subsets: ["latin", "telugu"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
});

const gurajada = Gurajada({
  subsets: ["telugu"],
  weight: "400",
  variable: "--font-poster",
  display: "swap",
});

const title = `${SITE.name}: ads, reels, posters and websites in Telugu and English`;

export const metadata: Metadata = {
  title,
  description: SITE.description,
  openGraph: { title, description: SITE.description, type: "website", locale: "en_IN", siteName: SITE.name },
};

export const viewport: Viewport = { themeColor: "#898ac3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anek.variable} ${gurajada.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
