import type { Metadata } from "next";
import { Zen_Dots, Sora, Inter } from "next/font/google";
import "../app/globals.css";
import { cn } from "@/lib/utils";

const zendots = Zen_Dots({
  variable: "--font-zendots",
  subsets: ["latin"],
  weight: ["400"]
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"]
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Fusa",
  description: "Fusa - Sistema de Gestão de Eventos"
};

export default function RootLayout({
  children,
  className
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <html lang="pt-Br">
      <body
        className={cn(
          `${sora.variable} ${zendots.variable} ${inter.variable} antialiased`,
          className
        )}
      >
        {children}
      </body>
    </html>
  );
}
