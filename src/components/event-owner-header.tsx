import Link from "next/link";
import {
  BurguerButton,
  CalendarCheck,
  Cart,
  LogoutIcon,
  PlusCircle,
  UserCircle
} from "./icons";
import { UserIcon } from "./icons";
import { Button } from "./ui/button";
import { CreateEventDialog } from "@/app/dashboard/events/_components/create-event-dialog";
import { useState } from "react";
import { X } from "lucide-react";
import { handleLogout } from "@/lib/utils";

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

        <button className="text-white" onClick={handleLogout}>
          <LogoutIcon className="h-10 w-5" />
        </button>
      </div>
      <EventOwnerHeaderMobile />
    </div>
  );
}

function EventOwnerHeaderMobile() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="flex items-center gap-4 sm:hidden">
      <Link href="/cart" className="flex items-center">
        <Cart />
      </Link>

      <button
        type="button"
        onClick={() => setOpenMenu(true)}
        className="flex items-center justify-center md:hidden"
      >
        <BurguerButton />
      </button>

      {openMenu && (
        <div className="fixed inset-0 z-40">
          <div
            data-state={openMenu ? "open" : "closed"}
            className="bg-primary data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed top-0 right-0 flex h-dvh w-[280px] flex-col px-7 py-9"
          >
            <button className="self-end" onClick={() => setOpenMenu(false)}>
              <X className="text-white" />
            </button>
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
          </div>
        </div>
      )}
    </div>
  );
}
