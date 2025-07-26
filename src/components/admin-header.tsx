import { BurguerButton } from "./icons";
import { UserIcon } from "./icons";
import { useRouter } from "next/navigation";

export function AdminHeader() {
  const router = useRouter();

  const handleClick = () => {
    router.push("/dashboard/admin");
  };
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center md:hidden">
          <BurguerButton />
        </button>
        <button
          onClick={handleClick}
          className="flex items-center justify-center"
        >
          <UserIcon />
        </button>
      </div>
    </div>
  );
}
