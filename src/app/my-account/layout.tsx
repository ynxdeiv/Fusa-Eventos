import { Metadata } from "next";
import { Header } from "@/components/header";
export const metadata: Metadata = {
  title: "Fusa | Minha Conta",
  description: "Fusa - Edite suas informações"
};

export default function MyAccountPage({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="bg-primary flex h-dvh w-full flex-col items-center">
        <Header />
        <div className="bg-admin h-dvh w-full">{children}</div>
      </main>
    </>
  );
}
