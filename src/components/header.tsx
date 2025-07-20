"use client";

import { LoginDialog } from "./login/login-dialog";
import { Cart } from "./icons";
import Link from "next/link";
import { SearchInput } from "./search-input";
export function Header() {
  return (
    <div className="bg-primary flex w-full items-center justify-center">
      <header className="flex max-h-24 w-full max-w-[1024px] items-center justify-between py-9">
        <h1 className="font-zendots text-3xl text-white">Fusa</h1>
        <div className="flex flex-1 items-center justify-end gap-5">
          <SearchInput />
          <LoginDialog>
            <button className="rounded-4xl border border-white px-3 py-1 text-white">
              Entrar
            </button>
          </LoginDialog>
          <Link href="/cart">
            <Cart />
          </Link>
        </div>
      </header>
    </div>
  );
}
