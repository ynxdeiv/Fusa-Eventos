import { Loupe } from "./icons";
import { Input } from "./ui/input";

export function SearchInput() {
  return (
    <div className="relative w-full max-w-[376px]">
      <Input
        placeholder="Buscar eventos"
        className="h-9 w-full flex-1 rounded-4xl bg-white py-3 pr-12 text-black placeholder:text-black/50"
      />
      <div className="absolute top-1/2 right-3 -translate-y-1/2 text-black/50">
        <Loupe />
      </div>
    </div>
  );
}
