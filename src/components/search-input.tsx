import { Loupe } from "./icons";
import { Input } from "./ui/input";

export function SearchInput() {
  return (
    <div className="xs:max-w-[200px] relative w-full max-w-[127px] self-end sm:max-w-[376px]">
      <Input
        placeholder="Buscar eventos"
        className="xs:text-base h-9 w-full rounded-4xl bg-white py-2 pr-4 text-[10px] text-black placeholder:text-black/50 md:flex-1 md:py-3 md:pr-12"
      />
      <div className="absolute top-1/2 right-3 -translate-y-1/2 text-black/50">
        <Loupe className="xs:size-4 size-3" />
      </div>
    </div>
  );
}
