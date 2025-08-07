"use client";

import { LoginDialog } from "./login/login-dialog";
import { UserCircle } from "./icons";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import { AdminHeader } from "./admin-header";
import { EventOwnerHeader } from "./event-owner-header";
import { Button } from "./ui/button";
import { UserCart } from "./user-cart";
import { MobileMenu } from "./mobile-menu";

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
          <ul className="hidden items-center gap-[60px] text-white sm:flex">
            <li>
              <Link href="/#categorias">Categorias</Link>
            </li>
            <li>
              <Link href="/#novidades">Novidades</Link>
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
          <>
            <NotLoggedIn />
            <MobileMenu>
              <HeaderMobile />
            </MobileMenu>
          </>
        )}
      </header>
    </div>
  );
}

function HeaderMobile() {
  return (
    <div className="flex flex-col gap-6 pt-[70px]">
      <LoginDialog>
        <Button
          variant="outline"
          className="mt-5 flex h-9 items-center gap-[6px] self-end rounded-2xl border border-white px-2 py-3"
        >
          Entrar
        </Button>
      </LoginDialog>
      <ul className="flex flex-col items-end gap-6 text-white">
        <li className="rounded-2xl border border-white px-2 py-[6px]">
          <Link href="/#categorias">Categorias</Link>
        </li>
        <li className="rounded-2xl border border-white px-2 py-[6px]">
          <Link href="/#novidades">Novidades</Link>
        </li>
        <li className="rounded-2xl border border-white px-2 py-[6px]">
          <Link href="/about">Sobre nós</Link>
        </li>
      </ul>
    </div>
  );
}

function NotLoggedIn() {
  return (
    <div className="hidden items-center justify-end gap-4 sm:flex md:gap-3">
      <LoginDialog>
        <Button
          variant="outline"
          className="flex h-9 items-center gap-[6px] rounded-2xl border border-white px-2 py-3"
        >
          Entrar
          <UserCircle />
        </Button>
      </LoginDialog>
      <UserCart />
    </div>
  );
}
