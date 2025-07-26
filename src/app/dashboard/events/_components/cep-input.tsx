import { Input } from "@/components/ui/input";
import { formatCep, getRawCep } from "@/lib/utils";
import { useState } from "react";

interface CepInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error: boolean;
  value: string;
  onChangeValue: (value: string) => void;
}

export function CepInput({
  error,
  value,
  onChangeValue,
  id,
  ...props
}: CepInputProps) {
  const [cep, setCep] = useState(formatCep(value ?? ""));

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const rawValue = e.target.value;
    const formattedValue = formatCep(rawValue);
    setCep(formattedValue);

    onChangeValue(getRawCep(formattedValue));
  }

  return (
    <Input
      type="text"
      id={id}
      aria-invalid={!!error}
      placeholder="CEP"
      {...props}
      value={cep}
      onChange={handleChange}
    />
  );
}
