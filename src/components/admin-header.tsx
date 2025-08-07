import { handleLogout } from "@/lib/utils";
import { BurguerButton, LogoutIcon } from "./icons";
import { UserIcon } from "./icons";
import Link from "next/link";
import { UserCart } from "./user-cart";

export function AdminHeader() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center md:hidden">
          <BurguerButton />
        </button>
        <Link href="/dashboard/admin">
          <button className="flex items-center justify-center">
            <UserIcon />
          </button>
        </Link>
        <UserCart />
        <button className="text-white" onClick={handleLogout}>
          <LogoutIcon className="h-10 w-5" />
        </button>
      </div>
    </div>
  );
}
