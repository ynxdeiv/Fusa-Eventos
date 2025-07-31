import { Footer } from "@/components/footer";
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
      <main className="bg-gradient-dark-blue flex min-h-dvh w-full flex-col items-center">
        <Header />
        {children}

        <Footer />
      </main>
    </>
  );
}
