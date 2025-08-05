import { ArrowCircleRight, SmileySad } from "@/components/icons";
import { Button } from "@/components/ui/button";

export function EmptyCart() {
  function handleOnCleanFilters() {
    window.location.href = "/events";
  }

  return (
    <div className="mx-auto flex w-full max-w-[742px] flex-col items-center justify-center gap-10 py-10">
      <h6 className="xs:text-[2rem] text-base font-bold text-white">
        Nenhum evento no carrinho.
      </h6>
      <SmileySad className="text-white" />
      <p className="xs:text-[2rem] text-center text-base font-normal text-white">
        Seu carrinho está vazio por enquanto. Que tal explorar os eventos e
        encontrar o próximo imperdível?
      </p>

      <Button
        type="button"
        onClick={handleOnCleanFilters}
        className="rounded-custom flex h-auto items-center gap-1 p-3"
      >
        Ver Eventos <ArrowCircleRight className="size-6 text-white" />
      </Button>
    </div>
  );
}
