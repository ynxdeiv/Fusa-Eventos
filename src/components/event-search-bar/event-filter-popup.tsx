"use client";

import { KeyboardEvent, ReactNode, useEffect, useState } from "react";
import { Separator } from "../ui/separator";
import { CalendarBlank, TagSimple, XCircle } from "../icons";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { useCategories } from "@/hooks/use-categories";
import { DateInput } from "./date-input";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "../ui/dialog";

interface EventFilterPopupProps {
  children: ReactNode;
  selectedDate: Date | undefined;
  handleSelectedDate: (date: Date | undefined) => void;
  categories: string[];
  handleSetCategories: (categories: string[]) => void;
}

export function EventFilterPopup({
  children,
  selectedDate,
  handleSelectedDate,
  categories = [],
  handleSetCategories
}: EventFilterPopupProps) {
  const { categories: prismicCategories } = useCategories();

  const [categoriesSelected, setCategoriesSelected] = useState<string[]>([]);
  const [date, setDate] = useState<Date | undefined>(selectedDate);

  function handleAddCategory(categoryName: string) {
    if (categoriesSelected.find((item) => item === categoryName)) return;
    setCategoriesSelected((prev) => [...prev, categoryName]);
  }

  function handleRemoveCategory(categoryName: string) {
    setCategoriesSelected((prev) =>
      prev.filter((item) => item !== categoryName)
    );
  }

  function handleOnDeleteCategory(
    e: KeyboardEvent<SVGSVGElement>,
    category: string
  ) {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      handleRemoveCategory(category);
    }
  }

  function handleSetCategoriesSelected(categories: string[]) {
    setCategoriesSelected(categories);
  }

  function handleOnSetDate(newDate: Date | undefined) {
    setDate(newDate);
  }

  function handleDeleteFilters() {
    setDate(undefined);
    setCategoriesSelected([]);
  }

  function handleSetFilters() {
    handleSetCategories(categoriesSelected);
    handleSelectedDate(date);
  }

  useEffect(() => {
    handleSetCategoriesSelected(categories);
  }, [categories]);

  useEffect(() => {
    if (selectedDate) setDate(selectedDate);
  }, [selectedDate]);

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="bg-primary xs:border-0 flex flex-col gap-5 text-white sm:p-10">
        <DialogHeader className="pt-0">
          <DialogTitle className="text-[2.5rem]">Filtrar eventos</DialogTitle>
          <Separator />
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-1 text-xl">
            <CalendarBlank /> Data
          </span>
          <DateInput date={date} setDate={handleOnSetDate} />
        </div>

        <div className="flex flex-col gap-3">
          <span className="flex items-center gap-1 text-xl">
            <TagSimple /> Categorias
          </span>
          <ul className="flex flex-wrap gap-1">
            {prismicCategories?.map((category) => {
              const isSelected = categoriesSelected.find(
                (item) => item === category.categorytext
              );

              return (
                <li key={category.categorytext}>
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    className={cn(
                      "h-auto rounded-[20px] border border-white p-[10px] text-xs font-semibold",
                      {
                        ["bg-gradient-blue gap-1 border-0"]: isSelected
                      }
                    )}
                    onClick={() =>
                      handleAddCategory(String(category.categorytext))
                    }
                  >
                    {category.categorytext}
                    {isSelected && (
                      <XCircle
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveCategory(String(category.categorytext));
                        }}
                        onKeyDown={(e) =>
                          handleOnDeleteCategory(
                            e,
                            String(category.categorytext)
                          )
                        }
                      />
                    )}
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>

        <DialogFooter className="flex flex-wrap items-start gap-5 pt-10 sm:items-center">
          <Button
            className="border-secondary h-[49px] w-full rounded-[20px] px-[14px] sm:w-auto"
            variant="outline"
            type="button"
            onClick={handleDeleteFilters}
          >
            Limpar filtros
          </Button>

          <DialogClose asChild>
            <Button
              type="button"
              onClick={handleSetFilters}
              className="h-[49px] w-full rounded-[20px] sm:w-auto"
            >
              Aplicar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
