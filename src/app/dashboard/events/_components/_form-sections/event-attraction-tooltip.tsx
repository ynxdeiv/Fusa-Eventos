import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";

interface EventTooltipProps {
  message: string;
}

export function EventTooltip({ message }: EventTooltipProps) {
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
        <p>{message}</p>
      </TooltipContent>
    </Tooltip>
  );
}
