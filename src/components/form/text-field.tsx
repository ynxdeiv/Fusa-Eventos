import { ErrorMessage } from "../error-message";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export interface TextFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error: boolean;
  errorMessage: string | undefined;
}

export function TextField({
  label,
  id,
  error,
  errorMessage,
  ...props
}: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} aria-invalid={!!error} {...props} />
      <ErrorMessage isError={error} message={errorMessage} />
    </div>
  );
}
