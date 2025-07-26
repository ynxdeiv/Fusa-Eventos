import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fusa | Redefinir Senha",
  description: "Fusa - Redefinir Senha"
};

export default function NewPasswordLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <main className="bg-primary h-dvh w-full">{children}</main>;
}
