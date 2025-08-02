"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { DashboardStatsCards } from "./_components/dashboard-stats-card";
import { DashboardChart } from "./_components/dashboard-chart";
import { useGetUsers } from "@/hooks/use-get-users";
import { DashboardTable } from "./_components/dashboard-table";
import { useGetPlatformStatistics } from "@/hooks/use-get-platform-statistics";
import { Spinner } from "@/components/ui/spinner";

export default function AdminDashboardPage() {
  const router = useRouter();

  const { data } = useGetUsers();
  const { statistics, isLoading: isStatisticsLoading } =
    useGetPlatformStatistics();

  const handleClick = () => {
    router.push("/dashboard/admin/register-user");
  };

  return (
    <div className="flex h-full w-full max-w-[1208px] flex-col items-center gap-10 px-5 py-28">
      {statistics ? (
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="grid grid-cols-1 gap-x-7 gap-y-7 sm:grid-cols-2">
            <DashboardStatsCards
              label="Ingressos Vendidos"
              value={statistics.ticketsSold}
            />
            <DashboardStatsCards
              label="Anunciantes Cadastrados"
              value={statistics.advertisersRegistered}
            />
            <DashboardStatsCards
              label="Eventos Criados"
              value={statistics.eventsCreated}
            />
            <DashboardStatsCards
              label="Ganhos Recebidos"
              value={statistics.earningsReceived}
              moneyValue
            />
          </div>

          <DashboardChart statistics={statistics} />
        </div>
      ) : isStatisticsLoading ? (
        <Spinner />
      ) : (
        <div className="flex h-12 w-full items-center justify-center text-lg text-white">
          Não foi possível obter as estatísticas.
        </div>
      )}

      <div className="flex w-full flex-wrap items-center justify-between gap-y-4">
        <h4 className="text-[2rem] font-semibold text-white">
          Lista de Cadastros
        </h4>

        <Button
          onClick={handleClick}
          type="button"
          className="w-fit p-4"
          variant="outline"
        >
          Cadastrar Novo Anunciante
        </Button>
      </div>

      <DashboardTable users={data?.data ?? []} />
    </div>
  );
}
