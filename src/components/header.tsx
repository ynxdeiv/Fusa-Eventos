"use client";

import { LoginDialog } from "./login/login-dialog";
import { Cart } from "./icons";
import Link from "next/link";
import { SearchInput } from "./search-input";

export function Header() {
  return (
    <div className="bg-primary flex w-full flex-col items-center justify-center">
      <header className="flex w-full max-w-[1024px] items-center justify-between px-6 py-5 md:p-4">
        <h1 className="font-zendots text-sm text-white sm:text-2xl">Fusa</h1>
        <SearchInput />
        <div className="flex items-center gap-4 md:gap-3">
          <LoginDialog>
            <button className="rounded-full border border-white p-2 text-xs text-white md:px-4 md:py-2 md:text-base">
              Entrar
            </button>
          </LoginDialog>
          <Link href="/cart" className="flex items-center">
            <Cart />
          </Link>
        </div>
      </header>
    </div>
  );
}
