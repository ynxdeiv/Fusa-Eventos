import { useGetHero } from "@/hooks/use-get-hero";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText } from "@prismicio/react";

export function Hero() {
  const { title, subtitle, image } = useGetHero();

  return (
    <section className="relative z-0 -mt-16 h-[628px] w-full rounded-[40px]">
      <div className="relative z-10 flex h-full w-full max-w-[720px] flex-col justify-center gap-12 pl-[105px]">
        <div className="font-inter text-[4rem] leading-tight font-semibold text-white">
          <PrismicRichText field={title} />
        </div>
        <div className="font-inter text-[2rem] text-white">
          <PrismicRichText field={subtitle} />
        </div>
      </div>
      <PrismicNextImage
        field={image}
        className="absolute top-0 h-full w-full rounded-[40px] object-cover backdrop-blur-xs"
      />
      <div className="pointer-events-none absolute inset-0 rounded-[40px] bg-black/45" />
    </section>
  );
}
