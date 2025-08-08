interface ValueCardProps {
  title: string;
  description: string;
}
export function ValueCard({ title, description }: ValueCardProps) {
  return (
    <div className="rounded-custom flex max-w-[376px] flex-col justify-between gap-12 bg-gradient-to-b from-[#0000FF] to-[#000099] p-8 text-start">
      <h2 className="font-zendots xs:text-[2.5rem] max-w-[253px] text-xl font-bold text-white">
        {title}
      </h2>
      <p className="h-[40px] w-[80px] overflow-hidden text-[8px] break-words text-white sm:h-auto sm:w-auto sm:max-w-[253px] sm:text-2xl">
        {description}
      </p>
    </div>
  );
}
