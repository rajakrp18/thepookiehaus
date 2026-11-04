import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700", "800", "900"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "The Pookie Haus",
  description:
    "Order gourmet NY cookies, fudgy Belgian brownies, artisan Tres Leches, and baked cheesecakes fresh in Newtown, Kolkata. 100% homemade, crafted with love.",
  keywords: [
    "The Pookie Haus",
    "Bakery Newtown Kolkata",
    "NY Cookies Kolkata",
    "Tres Leches Newtown",
    "Cheesecake Kolkata",
    "Brownies Newtown",
  ],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunitoSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#633B29] font-sans antialiased selection:bg-[#F2D46F] selection:text-[#633B29]">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
