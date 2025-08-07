interface ValueCardProps {
  title: string;
  description: string;
}
export function ValueCard({ title, description }: ValueCardProps) {
  return (
    <div className="rounded-custom flex h-[100px] w-[100px] flex-col items-start gap-3 bg-gradient-to-b from-[#0000FF] to-[#000099] p-2 text-start sm:h-auto sm:w-[376px] sm:gap-12 sm:p-8">
      <h2 className="font-zendots text-[11px] font-bold break-words text-white sm:max-w-[253px] sm:text-xl sm:text-[2.5rem]">
        {title}
      </h2>
      <p className="h-[40px] w-[80px] overflow-hidden text-[8px] break-words text-white sm:h-auto sm:w-auto sm:max-w-[253px] sm:text-2xl">
        {description}
      </p>
    </div>
  );
}
