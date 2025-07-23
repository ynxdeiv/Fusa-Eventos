import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fusa | Meus Eventos",
  description: "Fusa - Visualize e gerencie seus eventos"
};

export default function MyEventsPage({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="bg-primary h-dvh w-full">{children}</main>;
}
