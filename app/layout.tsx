import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SplashScreen from "@/components/SplashScreen";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://violettmutfak.com.tr"),

  title: {
    default: "VIOLETT | Endüstriyel Mutfak Ekipmanları",
    template: "%s | VIOLETT",
  },

  description:
    "VIOLETT Endüstriyel Mutfak; endüstriyel mutfak ekipmanları, proje, satış ve profesyonel çözümler sunmaktadır.",

  keywords: [
    "VIOLETT",
    "Endüstriyel Mutfak",
    "Endüstriyel Mutfak Ekipmanları",
    "Adana Endüstriyel Mutfak",
    "Mutfak Projelendirme",
    "Cafe Ekipmanları",
    "Restaurant Ekipmanları",
    "Otel Mutfak Ekipmanları",
    "Paslanmaz Mutfak",
  ],

  authors: [
    {
      name: "VIOLETT",
    },
  ],

  creator: "VIOLETT",

  openGraph: {
    title: "VIOLETT Endüstriyel Mutfak",
    description:
      "Endüstriyel mutfak ekipmanları ve profesyonel mutfak çözümleri.",
    url: "https://violettmutfak.com.tr",
    siteName: "VIOLETT",
    locale: "tr_TR",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-black">

  <SplashScreen />

  

<Navbar />

<div className="relative z-10 pt-24">
  {children}
  <Footer />
</div>

</body>
    </html>
  );
}
