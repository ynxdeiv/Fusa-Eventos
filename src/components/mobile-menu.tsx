import { ReactNode, useState } from "react";
import { BurguerButton } from "./icons";
import { UserCart } from "./user-cart";
import { X } from "lucide-react";

interface MobileMenuProps {
  children: ReactNode;
}

export function MobileMenu({ children }: MobileMenuProps) {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="flex items-center gap-4 sm:hidden">
      <UserCart />

      <button
        type="button"
        onClick={() => setOpenMenu(true)}
        className="flex items-center justify-center md:hidden"
      >
        <BurguerButton />
      </button>

      {openMenu && (
        <div className="fixed inset-0 z-40">
          <div
            data-state={openMenu ? "open" : "closed"}
            className="bg-primary data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed top-0 right-0 flex h-dvh w-[280px] flex-col px-7 py-9"
          >
            <button className="self-end" onClick={() => setOpenMenu(false)}>
              <X className="text-white" />
            </button>
            {children}
          </div>
        </div>
      )}
    </div>
  );
}
