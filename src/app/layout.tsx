import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DFT Consulting LLC | Accounting & Tax Advisory",
  description: "Premium accounting, tax, and small business advisory support in Saint Paul, Minnesota.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          inter.variable,
          cormorant.variable,
          "font-sans text-dft-ink bg-dft-bg antialiased selection:bg-dft-rust/20"
        )}
      >
        {children}
      </body>
    </html>
  );
}
