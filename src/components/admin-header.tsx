import { BurguerButton } from "./icons";
import { UserIcon } from "./icons";

export function AdminHeader() {
  return (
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
  );
}
