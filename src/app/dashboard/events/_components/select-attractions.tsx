"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { AttractionTag } from "./attraction-tag";
import { AttractionsType } from "@/types";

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

  const handleAddTag = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const isEnterKey = event.key === "Enter";
    const trimmedValue = inputValue.trim();

    if (!isEnterKey) return;

    event.preventDefault();
    event.stopPropagation();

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
      <Input
        id="select-tags"
        {...rest}
        onKeyDown={handleAddTag}
        value={inputValue}
        onChange={onInputChange}
        placeholder="Atrações"
      />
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
