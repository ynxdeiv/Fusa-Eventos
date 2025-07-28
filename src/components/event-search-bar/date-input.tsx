import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { PlusCircle, XCircleFill } from "../icons";
import { DayPicker } from "react-day-picker";
import { ptBR } from "react-day-picker/locale";
import { format } from "date-fns";

interface DateInputProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
}

export function DateInput({ date, setDate }: DateInputProps) {
  function handleSetDate(newDate: Date | undefined) {
    return setDate(newDate);
  }

  return (
    <div className="flex items-center justify-center gap-1 self-start rounded-[20px] border border-white p-[10px]">
      <span
        className={cn(
          "bg-gray rounded-[14px] px-2 text-base font-normal text-white",
          {
            ["bg-secondary"]: date
          }
        )}
      >
        {date ? format(date, "dd/MM/yyyy") : "DD/MM/AAAA"}
      </span>
      {date && (
        <button type="button" onClick={() => handleSetDate(undefined)}>
          <XCircleFill />
        </button>
      )}
      <Popover>
        <PopoverTrigger asChild>
          {!date && (
            <button type="button">
              <PlusCircle />
            </button>
          )}
        </PopoverTrigger>
        <PopoverContent className="border border-white">
          <DayPicker
            animate
            mode="single"
            selected={date}
            onSelect={handleSetDate}
            locale={ptBR}
            classNames={{
              today: "text-white",
              selected: "bg-white text-black border-0 rounded-md",
              chevron: "fill-white"
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
