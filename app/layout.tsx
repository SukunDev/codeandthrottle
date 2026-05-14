import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codeandthrottle.dev"),
  title: {
    default: "Code & Throttle",
    template: "%s | Code & Throttle",
  },
  description: "From the terminal to the sky. Personal blog by a developer and FPV pilot from Semarang, Indonesia.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://codeandthrottle.dev",
    siteName: "Code & Throttle",
  },
  twitter: {
    card: "summary_large_image",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${jetbrainsMono.variable} h-full antialiased bg-[#0D1117]`}
    >
      <body className="bg-[#0D1117] text-[#E0E2EA] min-h-full flex flex-col pt-16">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
