import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nusantara Digital Solutions | Solusi Digital Terpercaya",
  description: "Kami membantu bisnis berkembang melalui pembuatan website dan aplikasi berkualitas tinggi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} antialiased`}
      >
        <div className="blob-container">
          <div className="blob bg-indigo-200 top-[-100px] left-[-100px]" />
          <div className="blob bg-blue-100 bottom-[-100px] right-[-100px] animation-delay-2000" />
          <div className="blob bg-purple-100 top-[20%] right-[10%] animation-delay-4000" />
        </div>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
