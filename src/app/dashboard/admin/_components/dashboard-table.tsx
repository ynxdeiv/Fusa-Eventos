import { DataTable } from "@/components/data-table";
import { User } from "@/types";
import { dashboardTableColumns } from "./dashboard-table-columns";

interface DashboardTableProps {
  users: User[];
}

export function DashboardTable({ users }: DashboardTableProps) {
  return (
    <DataTable
      columns={dashboardTableColumns}
      data={users.filter((user) => user.role === "EVENT_OWNER")}
    />
  );
}
