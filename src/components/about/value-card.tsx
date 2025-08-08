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
      <p className="xs:text-2xl max-w-[253px] text-sm text-white">
        {description}
      </p>
    </div>
  );
}
