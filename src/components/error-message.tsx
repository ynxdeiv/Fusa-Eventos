interface ErrorMessageProps {
  message?: string;
  isError: boolean;
}

export function ErrorMessage({ isError, message }: ErrorMessageProps) {
  return (
    <>
      {isError && <span className="text-destructive text-xs">{message}</span>}
    </>
  );
}
