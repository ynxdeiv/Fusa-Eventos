import Link from "next/link";
import { CalendarCheck, PlusCircle } from "./icons";
import { UserIcon } from "./icons";
import { SearchInput } from "./search-input";
import { Button } from "./ui/button";

export function EventOwnerHeader() {
  return (
    <div className="flex flex-1 items-center gap-3">
      <div className="flex flex-1 items-center justify-end gap-4">
        <SearchInput />
        <Button className="h-auto gap-[10px] rounded-2xl py-1 pr-1 pl-[10px]">
          Novo Evento <PlusCircle />
        </Button>

        <Link href="/dashboard/events">
          <Button
            variant="outline"
            className="h-auto gap-[10px] rounded-2xl border-1 border-white px-[10px] py-1"
          >
            Meus Eventos <CalendarCheck />
          </Button>
        </Link>
        <button className="flex items-center justify-center">
          <UserIcon />
        </button>
      </div>
    </div>
  );
}
