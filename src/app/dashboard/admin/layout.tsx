import { Header } from "@/components/header";
import { Metadata } from "next";
import { Footer } from "@/components/footer";
export const metadata: Metadata = {
  title: "Fusa | Dashboard - Admin",
  description:
    "Painel administrativo do Fusa, onde você pode gerenciar eventos, usuários e muito mais."
};

export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-admin flex min-h-dvh w-full flex-col items-center">
      <Header />
      {children}
      <Footer />
    </main>
  );
}
