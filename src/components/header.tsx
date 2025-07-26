"use client";

import { LoginDialog } from "./login/login-dialog";
import { Cart } from "./icons";
import Link from "next/link";
import { SearchInput } from "./search-input";
import { useAuth } from "@/hooks/use-auth";
import { AdminHeader } from "./admin-header";
import { EventOwnerHeader } from "./event-owner-header";
export function Header() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="bg-primary flex w-full flex-col items-center justify-center">
      <header className="flex w-full max-w-[1072px] items-center justify-between px-6 py-5 md:p-4">
        <Link href="/">
          <h1 className="font-zendots xs:text-2xl text-sm text-white">Fusa</h1>
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-5">
            {user.role === "ADMIN" ? <AdminHeader /> : <EventOwnerHeader />}
          </div>
        ) : (
          <NotLoggedIn />
        )}
      </header>
    </div>
  );
}

function NotLoggedIn() {
  return (
    <div className="flex flex-1 items-center justify-end gap-4 md:gap-3">
      <SearchInput />
      <LoginDialog>
        <button className="rounded-full border border-white p-2 text-xs text-white md:px-4 md:py-2 md:text-base">
          Entrar
        </button>
      </LoginDialog>
      <Link href="/cart" className="flex items-center">
        <Cart />
      </Link>
    </div>
  );
}
