import { AdminHeader } from "@/components/admin-header";
import { LayoutContainer } from "@/components/layout-container";
import { AdminBody } from "@/components/admin";
export default function AdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LayoutContainer>
      <AdminHeader />

      {children}
      <AdminBody />
    </LayoutContainer>
  );
}
