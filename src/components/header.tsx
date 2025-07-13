"use client";

import { LoginDialog } from "./login/login-dialog";
import { Input } from "./ui/input";
import { Loupe } from "./icons";
export function Header() {
  return (
    <div className="bg-primary flex w-full items-center justify-center">
      <header className="flex max-h-24 w-full max-w-[1024px] items-center justify-between py-9">
        <h1 className="font-zendots text-3xl text-white">Fusa</h1>
        <div className="flex gap-5">
          <div className="relative">
            <Input placeholder="Pesquisar" />
            <div className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400">
              <Loupe />
            </div>
          </div>
          <LoginDialog>
            <button className="text-white">Login</button>
          </LoginDialog>
        </div>
      </header>
    </div>
  );
}
