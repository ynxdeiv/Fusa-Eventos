"use client";

import { LoginDialog } from "./login/login-dialog";

export function Header() {
  return (
    <div className="bg-primary flex w-full items-center justify-center">
      <header className="flex max-h-24 w-full max-w-[1024px] items-center justify-between py-9">
        <h1 className="font-zendots text-3xl text-white">Fusa</h1>
        <div>
          <LoginDialog>
            <button className="text-white">Login</button>
          </LoginDialog>
        </div>
      </header>
    </div>
  );
}
