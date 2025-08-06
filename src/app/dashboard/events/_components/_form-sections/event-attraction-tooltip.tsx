import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";

export function AttractionTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger className="bg-[#0080FF]" asChild>
        <button
          type="button"
          className="font-sora size-5 rounded-full bg-[#8F8F8F] text-base font-semibold text-black"
        >
          i
        </button>
      </TooltipTrigger>
      <TooltipContent className="rounded-[10px]">
        <p>
          Digite o nome da atração e clique no botão ou ENTER para adicionar.
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
