import { SmileySad } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function EventsNotFound() {
  function handleOnCleanFilters() {
    window.location.href = "/events";
  }

  return (
    <div className="flex max-w-[742px] flex-col items-center justify-center gap-10">
      <h6 className="xs:text-[2rem] text-base font-bold text-white">
        Nenhum evento encontrado por aqui.
      </h6>
      <SmileySad className="text-white" />
      <p className="xs:text-[2rem] text-center text-base font-normal text-white">
        Tente ajustar os filtros ou explore outras datas — o palco ainda está
        montado!
      </p>

      <Button
        type="button"
        onClick={handleOnCleanFilters}
        className="rounded-custom bg-[#2B2B37] p-[14px]"
      >
        Limpar filtros
      </Button>
    </div>
  );
}
