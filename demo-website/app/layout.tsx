import type { Metadata } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Proof bakery and café",
  description: "Proof is a bakery and café on Foundry Lane. Bread from 7:30, coffee all day, and tables you can book online.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <a className="skip" href="#book">
          Skip to booking form
        </a>
        {children}
      </body>
    </html>
  );
}
