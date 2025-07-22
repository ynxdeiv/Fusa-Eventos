"use client";

import { LoginDialog } from "./login/login-dialog";
import { Cart } from "./icons";
import Link from "next/link";
import { SearchInput } from "./search-input";

export function Header() {
  return (
    <div className="bg-primary flex w-full flex-col items-center justify-center">
      <header className="flex w-full max-w-[1024px] items-center justify-between px-4 py-4">
        <h1 className="font-zendots text-2xl text-white">Fusa</h1>
        <div className="mx-4 max-w-sm flex-1">
          <SearchInput />
        </div>
        <div className="flex items-center gap-3">
          <LoginDialog>
            <button className="rounded-full border border-white px-4 py-2 text-white">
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
