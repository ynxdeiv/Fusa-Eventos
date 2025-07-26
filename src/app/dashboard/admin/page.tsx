"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { DashboardStatsCards } from "./_components/dashboard-stats-card";
import { DashboardChart } from "./_components/dashboard-chart";

export default function AdminDashboardPage() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/dashboard/admin/registeruser");
  };

  return (
    <div className="flex h-dvh w-full max-w-[1072px] flex-col items-center gap-10 pt-28">
      <div className="grid grid-cols-1 place-content-center gap-9 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-x-9 gap-y-7">
          <DashboardStatsCards label="Ingressos Vendidos" value={1427} />
          <DashboardStatsCards label="Anunciantes Cadastrados" value={42} />
          <DashboardStatsCards label="Eventos Criados" value={51} />
          <DashboardStatsCards
            label="Ganhos Recebidos"
            value={50203}
            moneyValue
          />
        </div>

        <DashboardChart />
      </div>

      <Button
        onClick={handleClick}
        type="button"
        className="w-fit p-4"
        variant="outline"
      >
        Cadastrar Novo Anunciante +
      </Button>
    </div>
  );
}
