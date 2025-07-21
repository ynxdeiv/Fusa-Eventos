"use client";
import { UserIcon } from "./icons";
export function AdminHeader() {
  return (
    <div className="bg-primary flex w-full items-center justify-center">
      <header className="flex max-h-24 w-full max-w-[1024px] items-center justify-between py-9">
        <h1 className="font-zendots text-3xl text-white">Fusa</h1>
        <div className="flex flex-1 items-center justify-end gap-5">
          <button type="button">
            <UserIcon />
          </button>
        </div>
      </header>
    </div>
  );
}
