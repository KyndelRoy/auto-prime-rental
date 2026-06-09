import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/common/Footer";
import { Navbar } from "@/components/common/Navbar";
import { site } from "@/lib/constants";

const display = Sora({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-display"
});

const text = Manrope({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-text"
});

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}`
  },
  description: site.description,
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${text.variable} font-text antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
