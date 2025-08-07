import Link from "next/link";
import { CalendarCheck, LogoutIcon, PlusCircle, UserCircle } from "./icons";
import { UserIcon } from "./icons";
import { Button } from "./ui/button";
import { CreateEventDialog } from "@/app/dashboard/events/_components/create-event-dialog";
import { handleLogout } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { UserCart } from "./user-cart";

export function EventOwnerHeader() {
  return (
    <div className="flex flex-1 items-center gap-3">
      <div className="hidden flex-1 items-center justify-end gap-4 sm:flex">
        <CreateEventDialog>
          <Button className="h-9 gap-[10px] rounded-2xl py-1 pr-1 pl-[10px]">
            Novo Evento <PlusCircle />
          </Button>
        </CreateEventDialog>

        <Link href="/dashboard/events">
          <Button
            variant="outline"
            className="h-9 gap-[10px] rounded-2xl border-1 border-white px-[10px] py-1"
          >
            Meus Eventos <CalendarCheck />
          </Button>
        </Link>
        <Link href="/my-account">
          <button className="flex items-center justify-center">
            <UserIcon />
          </button>
        </Link>
        <UserCart />

        <button className="text-white" onClick={handleLogout}>
          <LogoutIcon className="h-10 w-5" />
        </button>
      </div>
      <MobileMenu>
        <EventOwnerHeaderMobile />
      </MobileMenu>
    </div>
  );
}

function EventOwnerHeaderMobile() {
  return (
    <>
      <div className="mx-auto flex flex-col items-start gap-6 pt-16">
        <Link href={"/my-account"}>
          <Button
            variant="outline"
            className="h-auto gap-[10px] rounded-2xl border-1 border-white px-[10px] py-1"
          >
            Minha Conta <UserCircle />
          </Button>
        </Link>

        <CreateEventDialog>
          <Button className="h-auto gap-[10px] rounded-2xl py-1 pr-1 pl-[10px]">
            Novo Evento <PlusCircle />
          </Button>
        </CreateEventDialog>

        <Link href="/dashboard/events">
          <Button
            variant="outline"
            className="h-auto gap-[10px] rounded-2xl border-1 border-white px-[10px] py-1"
          >
            Meus Eventos <CalendarCheck />
          </Button>
        </Link>

        <Button
          variant="outline"
          className="h-auto w-auto gap-[10px] rounded-2xl border-1 border-white px-[10px] py-1"
          onClick={handleLogout}
        >
          Sair <LogoutIcon />
        </Button>
      </div>
    </>
  );
}
