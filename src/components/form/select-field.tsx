import { ErrorMessage } from "../error-message";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue
} from "../ui/select";

interface SelectFieldProps
  extends React.InputHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  error: boolean;
  errorMessage: string | undefined;
  selectValue: string;
  onValueChange: (value: string) => void;
  children: React.ReactNode;
}

export function SelectField({
  label,
  id,
  error,
  errorMessage,
  placeholder,
  selectValue,
  onValueChange,
  children
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Select value={selectValue} onValueChange={onValueChange}>
        <SelectTrigger aria-invalid={error} id={id}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
      <ErrorMessage isError={error} message={errorMessage} />
    </div>
  );
}
