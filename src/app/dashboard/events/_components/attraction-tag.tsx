import { XCircleFill } from "@/components/icons";

interface AttractionTagProps {
  name: string;
  handleRemoveTag: (name: string) => void;
}

export function AttractionTag({ name, handleRemoveTag }: AttractionTagProps) {
  return (
    <div className="flex items-center gap-2 px-2 py-1 text-sm text-white">
      <span className="bg-secondary flex h-5 items-center justify-center rounded-[14px] px-[10px] text-xs text-white">
        {name}
      </span>
      <button type="button" onClick={() => handleRemoveTag(name)}>
        <XCircleFill className="size-4" />
      </button>
    </div>
  );
}
