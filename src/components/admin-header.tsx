"use client";
import { BurguerButton } from "./icons";
import { UserIcon } from "./icons";

export function AdminHeader() {
  return (
    <div className="bg-primary flex w-full flex-col items-center justify-center">
      <header className="flex w-full max-w-[1024px] items-center justify-between px-4 py-4">
        <h1 className="font-zendots text-2xl text-white">Fusa</h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center md:hidden">
              <BurguerButton />
            </button>
            <button className="flex items-center justify-center">
              <UserIcon />
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
