import { Header } from "@/components/header";
import { LayoutContainer } from "@/components/layout-container";

export default function HomeLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LayoutContainer>
      <Header />
      {children}
    </LayoutContainer>
  );
}
