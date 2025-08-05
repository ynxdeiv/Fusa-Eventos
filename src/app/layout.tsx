import type { Metadata } from "next";
import { Zen_Dots, Sora, Inter } from "next/font/google";
import "../app/globals.css";
import "react-day-picker/style.css";
import { ReactQueryProvider } from "@/providers/react-query-provider";
import { ToastContainer } from "react-toastify";
import { AuthProvider } from "@/contexts/auth-context";
import { CheckoutContextProvider } from "@/contexts/checkout-context";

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
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-Br">
      <body
        className={`${sora.variable} ${zendots.variable} ${inter.variable} w-full antialiased`}
      >
        <ReactQueryProvider>
          <AuthProvider>
            <CheckoutContextProvider>
              {children}
              <ToastContainer />
            </CheckoutContextProvider>
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
