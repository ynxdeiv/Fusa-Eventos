"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Eye, EyeClosed } from "./icons";

interface PasswordInputProps extends React.ComponentProps<"input"> {
  error: boolean;
}

export function PasswordInput({ error, ...props }: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  function handlePasswordVisible() {
    setIsPasswordVisible((prev) => !prev);
  }

  return (
    <div className="relative">
      <Input
        type={isPasswordVisible ? "text" : "password"}
        placeholder="********"
        className="pr-9"
        {...props}
        aria-invalid={error}
      />
      <button
        type="button"
        className="absolute top-1/2 right-5 -translate-y-1/2 text-white"
        onClick={handlePasswordVisible}
      >
        {isPasswordVisible ? <EyeClosed /> : <Eye />}
      </button>
    </div>
  );
}
