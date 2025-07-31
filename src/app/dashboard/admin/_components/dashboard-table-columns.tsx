"use client";

import { Pencil, Trash } from "@/components/icons";
import { User } from "@/types";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { DeleteUserConfirmDialog } from "./delele-user-confirm-dialog";

export const dashboardTableColumns: ColumnDef<User>[] = [
  {
    accessorKey: "name",
    header: "Anunciante",
    cell: ({ row }) => <div className="capitalize">{row.getValue("name")}</div>
  },
  {
    accessorKey: "createdAt",
    header: "Cadastrado em",
    cell: ({ row }) => (
      <div>{format(row.getValue("createdAt"), "dd/MM/yyyy")}</div>
    )
  },
  {
    accessorKey: "eventsCreated",
    header: "Eventos criados",
    cell: ({ row }) => (
      <div>{row.getValue("eventsCreated")} Eventos Criados</div>
    )
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const userRow = row.original;

      return (
        <div className="flex items-center gap-3">
          {/* <Link href={`/dashboard/admin/edit-user/${userRow.id}`}> */}
          <button type="button">
            <Pencil className="size-5" />
          </button>
          {/* </Link> */}
          <DeleteUserConfirmDialog user={userRow}>
            <button type="button">
              <Trash className="size-5" />
            </button>
          </DeleteUserConfirmDialog>
        </div>
      );
    }
  }
];
