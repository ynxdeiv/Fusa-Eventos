"use client";
import { Confetti, CalendarCheck, Cash } from "../icons";
import { Tag } from "lucide-react";
export default function EventData() {
  return (
    <>
      <div className="grid grid-cols-2 gap-[21px]">
        <div className="flex items-center justify-center rounded-2xl border-none bg-white/10 md:h-[141px] md:w-[250px]">
          <Confetti />
        </div>
        <div className="flex items-center justify-center rounded-2xl border-none bg-white/10 md:h-[141px] md:w-[250px]">
          <CalendarCheck width={94} height={94} />
        </div>
        <div className="flex items-center justify-center rounded-2xl border-none bg-white/10 md:h-[141px] md:w-[250px]">
          <Tag width={94} height={94} color="white" />
        </div>
        <div className="flex items-center justify-center rounded-2xl border-none bg-white/10 md:h-[141px] md:w-[250px]">
          <Cash />
        </div>
      </div>
    </>
  );
}
