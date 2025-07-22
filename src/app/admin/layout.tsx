import { AdminHeader } from "@/components/admin-header";
import { Metadata } from "next";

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
    <>
      <AdminHeader />
      {children}
    </>
  );
}
