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
    <>
      <Header />
      {children}
    </>
  );
}
