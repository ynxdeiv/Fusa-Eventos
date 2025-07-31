import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fusa | Home",
  description:
    "Fusa é uma plataforma de eventos que conecta pessoas e eventos de forma inovadora."
};

export default function HomeLayout({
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
