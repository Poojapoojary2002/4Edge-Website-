import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { RequestDemoProvider } from "@/src/component/requestDemoModal/RequestDemoContext";
import "./globals.css";

const outfitFont = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

const displayFont = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "4Edge",
  description: "Enterprise learning platforms, services, and scalable training systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfitFont.variable} ${displayFont.variable} h-full antialiased`}>

      <body className="min-h-full">
        <RequestDemoProvider>{children}</RequestDemoProvider>
      </body>
    </html>
  );
}

