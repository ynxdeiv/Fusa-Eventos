"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { AttractionTag } from "./attraction-tag";
import { AttractionsType } from "@/types";
import { PlusCircle } from "@/components/icons";

interface SelectAttractionsProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  defaultSelectValue: AttractionsType[];
  onValueChange: (tags: AttractionsType[]) => void;
}

export default function SelectAttractions({
  defaultSelectValue = [],
  onValueChange,
  ...rest
}: SelectAttractionsProps) {
  const [selectedTags, setSelectedTags] =
    useState<AttractionsType[]>(defaultSelectValue);
  const [inputValue, setInputValue] = useState("");

  const handleOnPressKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const isEnterKey = event.key === "Enter";

    if (!isEnterKey) return;

    event.preventDefault();
    event.stopPropagation();

    handleAddTag();
  };

  const handleAddTag = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue || selectedTags.includes({ name: trimmedValue })) return;

    const tags = selectedTags;
    tags.push({ name: trimmedValue });

    setSelectedTags(tags);
    onValueChange(tags);
    setInputValue("");
  };

  function onInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value);
  }

  function handleRemoveTag(name: string) {
    const tagsFiltered = selectedTags.filter((tag) => tag.name !== name);
    setSelectedTags(tagsFiltered);
    onValueChange(tagsFiltered);
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="xs:max-w-[200px] relative max-w-full">
        <Input
          id="select-tags"
          {...rest}
          onKeyDown={handleOnPressKey}
          value={inputValue}
          onChange={onInputChange}
          placeholder="Atrações"
          className="pr-10"
        />
        <button
          type="button"
          className="absolute top-1/2 right-2.5 -translate-y-1/2"
          onClick={handleAddTag}
        >
          <PlusCircle />
        </button>
      </div>
      <div className="flex flex-wrap gap-y-2">
        {selectedTags.map((tag) => {
          return (
            <AttractionTag
              name={tag.name}
              key={tag.name}
              handleRemoveTag={handleRemoveTag}
            />
          );
        })}
      </div>
    </div>
  );
}
