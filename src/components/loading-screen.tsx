import { Spinner } from "./ui/spinner";

export function LoadingScreen() {
  return (
    <div className="flex h-dvh w-full items-center justify-center bg-gray-100">
      <Spinner className="size-10 text-black" />
    </div>
  );
}
