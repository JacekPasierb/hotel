import type {Metadata} from "next";
import {Cinzel, Geist, Playfair_Display} from "next/font/google";
import "./globals.css";
import Header from "./ui/(Layout)/Header/Header";
import Footer from "./ui/(Layout)/Footer/Footer";
import GuestPerksSwiper from "./ui/(Layout)/GuestPerksSwipper/GuestPerksSwipper";
import Map from "./ui/(Layout)/Contact/Contact";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-subtitle",
});

export const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Hotel Luxury",
  description: "Hotel Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body
        className={`${geistSans.variable} ${playfair.variable} ${cinzel.variable}`}
      >
     
        <Header />
        <main>
          {children}
          <GuestPerksSwiper />
          <Map />
        </main>
        <Footer />
      </body>
    </html>
  );
}
