"use client";

import { LoginDialog } from "./login/login-dialog";
import { Cart, UserCircle } from "./icons";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { AdminHeader } from "./admin-header";
import { EventOwnerHeader } from "./event-owner-header";
import { Button } from "./ui/button";

export function Header() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="flex w-full flex-col items-center justify-center bg-transparent py-[30px]">
      <header className="flex w-full max-w-[1208px] items-center justify-between px-6 py-5 md:p-4 md:py-0">
        <Link href="/">
          <span className="font-zendots xs:text-[2rem] text-sm text-white">
            Fusa
          </span>
        </Link>

        {!isAuthenticated && (
          <ul className="hidden items-center gap-[60px] text-white md:flex">
            <li>
              <Link href="/">Categorias</Link>
            </li>
            <li>
              <Link href="/">Novidades</Link>
            </li>
            <li>
              <Link href="/">Perto de você</Link>
            </li>
            <li>
              <Link href="/about">Sobre nós</Link>
            </li>
          </ul>
        )}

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
    <div className="flex items-center justify-end gap-4 md:gap-3">
      <LoginDialog>
        <Button
          variant="outline"
          className="flex h-9 items-center gap-[6px] rounded-2xl border border-white px-2 py-3"
        >
          Entrar
          <UserCircle />
        </Button>
      </LoginDialog>
      <Link href="/cart" className="flex items-center">
        <Cart />
      </Link>
    </div>
  );
}
