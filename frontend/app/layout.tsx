import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zorbox | Exclusive Cafe & Restobar",
  description: "Experience artisanal dining in the heart of Cateel, Davao Oriental.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} antialiased scroll-smooth`}
    >
      <body className="min-h-[100dvh] flex flex-col font-sans bg-background text-foreground bg-noise relative">
        {/* Subtle noise overlay for editorial luxury feel */}
        <div className="fixed inset-0 z-[50] pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        {children}
      </body>
    </html>
  );
}
