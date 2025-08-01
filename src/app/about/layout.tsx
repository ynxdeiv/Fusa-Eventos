import { Header } from "@/components/header";
import { Metadata } from "next";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Fusa | Sobre Nós ",
  description:
    "Fusa é uma plataforma de eventos que conecta pessoas e eventos de forma inovadora."
};

export default function AboutLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-gradient-dark-blue min-h-dvh w-full px-6">
      <Header />
      {children}
      <Footer />
    </main>
  );
}
