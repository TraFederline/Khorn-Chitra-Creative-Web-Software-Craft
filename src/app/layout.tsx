import type { Metadata } from "next";
import { Inter, DM_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khorn Chitra — Creative Web Developer & Software Engineer",
  description:
    "Editorial scroll-story portfolio of Khorn Chitra, IT student and aspiring Creative Web Developer from Cambodia. Next.js, TypeScript, GSAP, Three.js, C/C++/C#.",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/profile-logo.png`,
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
      className={`${inter.variable} ${dmMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#F1ECEA] text-[#1F2430] antialiased selection:bg-[#DDAD95] selection:text-[#1F2430]">
        <div className="paper-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
