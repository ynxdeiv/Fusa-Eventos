"use client";

import { FormEvent, useEffect, useState } from "react";
import { MagnifyingGlass, SlidersHorizontal, XCircle } from "../icons";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { EventFilterPopup } from "./event-filter-popup";
import { formatDate } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { isValid, parseISO } from "date-fns";
import { useCategories } from "@/hooks/use-categories";

export function EventSearchBar() {
  const searchParams = useSearchParams();
  const { categories, isSuccess: isCategoriesSuccess } = useCategories();

  const [categoriesSelected, setCategoriesSelected] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [inputValue, setInputValue] = useState("");

  function handleSetCategories(categories: string[]) {
    setCategoriesSelected(categories);
  }

  function handleDeleteCategory(categoryName: string) {
    setCategoriesSelected((prev) =>
      prev.filter((item) => item !== categoryName)
    );
  }

  function handleOnSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const url = new URLSearchParams();

    const params = {
      date: selectedDate ? formatDate(selectedDate) : "",
      name: inputValue,
      category: categoriesSelected.join(",")
    };

    Object.entries(params).map((item) => {
      if (String(item[1]).trim() !== "") {
        url.append(item[0], String(item[1]));
      }
    });

    window.location.href = `/events?${url.toString()}`;
  }

  useEffect(() => {
    const date = searchParams.get("date");
    const name = searchParams.get("name");

    if (name) setInputValue(name);

    if (date && isValid(new Date(date))) {
      setSelectedDate(new Date(parseISO(date)));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const category = searchParams.get("category");

    if (category && isCategoriesSuccess) {
      const filterCategoriesRaw = category.split(",");
      filterCategoriesRaw.map((item) => {
        if (categories?.find((category) => category.categorytext === item)) {
          setCategoriesSelected((prev) => [...prev, item]);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCategoriesSuccess]);

  return (
    <section className="relative z-[5] mx-auto flex w-full max-w-[584px] flex-col items-center gap-[10px]">
      <form onSubmit={handleOnSubmit} className="relative flex h-[48px] w-full">
        <Input
          type="search"
          name="eventName"
          placeholder="Buscar eventos"
          className="w-full rounded-tl-[16px] rounded-tr-[20px] rounded-br-[20px] rounded-bl-[16px] bg-white px-5 pl-5 text-black placeholder:text-black/50"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button
          type="submit"
          className="bg-blue absolute right-0 h-full rounded-[20px] border-0 px-5 py-[10px]"
        >
          <MagnifyingGlass />
        </Button>
      </form>
      <ul className="flex flex-wrap items-center gap-1 self-start pl-5">
        <li>
          <EventFilterPopup
            categories={categoriesSelected}
            handleSetCategories={handleSetCategories}
            selectedDate={selectedDate}
            handleSelectedDate={setSelectedDate}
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
