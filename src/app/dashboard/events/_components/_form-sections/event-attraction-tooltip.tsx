import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

export function AttractionTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button">
          <Info className="size-4 text-white/80" />
        </button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Digite o nome da atração e clique no botão para adicionar.</p>
      </TooltipContent>
    </Tooltip>
  );
}
