import { X } from "lucide-react";

interface AttractionTagProps {
  name: string;
  handleRemoveTag: (name: string) => void;
}

export function AttractionTag({ name, handleRemoveTag }: AttractionTagProps) {
  return (
    <div className="border-admin flex items-center gap-2 rounded-4xl border-2 px-2 py-1 text-sm text-white">
      {name}
      <button type="button" onClick={() => handleRemoveTag(name)}>
        <X size={16} />
      </button>
    </div>
  );
}
