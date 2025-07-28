import { Header } from "@/components/header";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fusa | Eventos",
  description: "Fusa - Eventos"
};

export default function EventsLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="bg-gradient-dark-blue flex h-full w-full flex-col items-center">
        <Header />
        {children}
      </main>
    </>
  );
}
