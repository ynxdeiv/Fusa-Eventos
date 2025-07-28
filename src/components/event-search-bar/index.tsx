"use client";

import { FormEvent, useState } from "react";
import { MagnifyingGlass, SlidersHorizontal, XCircle } from "../icons";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { EventFilterPopup } from "./event-filter-popup";

export function EventSearchBar() {
  const [categoriesSelected, setCategoriesSelected] = useState<string[]>([]);

  function handleSetCategories(categories: string[]) {
    setCategoriesSelected(categories);
  }

  function handleDeleteCategory(categoryName: string) {
    setCategoriesSelected((prev) =>
      prev.filter((item) => item !== categoryName)
    );
  }

  function handleOnSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const eventName = (form.elements.namedItem("eventName") as HTMLInputElement)
      ?.value;
  }

  return (
    <section className="mx-auto flex w-full max-w-[584px] flex-col items-center gap-[10px]">
      <form onSubmit={handleOnSubmit} className="relative flex w-full">
        <Input
          type="search"
          name="eventName"
          placeholder="Buscar eventos"
          className="w-full rounded-tl-[16px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[16px] bg-white px-5 pl-5 text-black placeholder:text-black/50"
        />
        <Button
          type="submit"
          className="bg-blue absolute right-0 rounded-[20px] border-0 px-5 py-[10px]"
        >
          <MagnifyingGlass />
        </Button>
      </form>
      <ul className="flex items-center gap-1 self-start pl-5">
        <li>
          <EventFilterPopup
            categories={categoriesSelected}
            handleSetCategories={handleSetCategories}
          >
            <Button
              className="bg-gradient-light-blue flex h-auto items-center gap-1 rounded-[20px] border-0 p-[10px] text-xs"
              type="button"
            >
              <SlidersHorizontal /> Filtrar
            </Button>
          </EventFilterPopup>
        </li>
        {categoriesSelected.map((category) => {
          return (
            <li
              key={category}
              className="bg-gradient-blue flex h-auto items-center gap-1 rounded-[20px] border-0 p-[10px] text-xs font-semibold text-white"
            >
              {category}
              <button
                type="button"
                onClick={() => handleDeleteCategory(category)}
              >
                <XCircle />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
