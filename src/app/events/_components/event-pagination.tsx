"use client";

import { useState } from "react";
import { ArrowCircleLeft, ArrowCircleRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { cn, generatePagination } from "@/lib/utils";

const MAX_PAGES = 11;

export function EventPagination() {
  const [activePage, setActivePage] = useState(1);

  const handleIncrementPage = () => {
    if (activePage === MAX_PAGES) return;
    setActivePage((prev) => prev + 1);
  };

  const handleDecrementPage = () => {
    if (activePage == 1) return;
    setActivePage((prev) => prev - 1);
  };

  const handleChangePage = (page: number) => {
    setActivePage(page);
  };

  return (
    <nav className="mx-auto flex w-full justify-center">
      <div className="flex flex-row items-center gap-[10px]">
        <Button
          variant="ghost"
          type="button"
          className="p-0"
          onClick={handleDecrementPage}
          disabled={activePage === 1}
        >
          <ArrowCircleLeft />
        </Button>

        <ul className="flex items-center rounded-[20px] bg-white px-1 py-1">
          {generatePagination(activePage, MAX_PAGES).map((item) => {
            if (item === "...")
              return (
                <li className="px-4" key={crypto.randomUUID()}>
                  ...
                </li>
              );
            return (
              <li key={crypto.randomUUID()}>
                <Button
                  variant={activePage === item ? "default" : "ghost"}
                  className={cn("h-10 w-10 p-4 text-black", {
                    ["rounded-[20px] text-white"]: activePage === item
                  })}
                  onClick={() => handleChangePage(item as number)}
                >
                  {item}
                </Button>
              </li>
            );
          })}
        </ul>

        <Button
          variant="ghost"
          type="button"
          className="p-0"
          onClick={handleIncrementPage}
          disabled={activePage === MAX_PAGES}
        >
          <ArrowCircleRight />
        </Button>
      </div>
    </nav>
  );
}
