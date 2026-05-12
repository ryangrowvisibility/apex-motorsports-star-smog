import type { Metadata } from "next";
import { Big_Shoulders, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Apex Motorsports — STAR-Certified Smog Check + ASE Master Auto Repair · South Sacramento",
  description:
    "Owner Khang is an ASE Master technician running a STAR-certified Smog Check station on Florin Road. Honda, Acura, Lexus, Toyota, Nissan, Infiniti. $40 smog. 5.0 stars across 41 Yelp + 33 smogcheck.org reviews. (916) 858-9690.",
  openGraph: {
    title: "Apex Motorsports — STAR Smog + ASE Master · Sacramento",
    description:
      "STAR-certified smog station with an ASE Master in the bay. 5.0★ from 74 reviews across Yelp + smogcheck.org. South Sacramento.",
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
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
