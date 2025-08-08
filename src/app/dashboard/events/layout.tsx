import { Metadata } from "next";
import { Header } from "@/components/header";

export const metadata: Metadata = {
  title: "Fusa | Meus Eventos",
  description: "Fusa - Visualize e gerencie seus eventos"
};

export default function MyEventsPage({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="bg-primary flex min-h-dvh w-full flex-col items-center">
        <Header />
        {children}
      </main>
    </>
  );
}
