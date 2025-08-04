import { useGetHero } from "@/hooks/use-get-hero";
import { PrismicNextImage } from "@prismicio/next";
import { PrismicRichText } from "@prismicio/react";

export function Hero() {
  const { title, subtitle, image } = useGetHero();

  return (
    <section className="relative z-0 mt-4 h-[628px] w-full rounded-[40px] md:-mt-16">
      <div className="relative z-10 flex h-full w-full max-w-[80%] flex-col justify-center gap-12 pl-5 md:max-w-[720px] md:pl-[105px]">
        <div className="font-inter text-[2rem] leading-tight font-semibold text-white sm:text-[3rem] md:text-[4rem]">
          <PrismicRichText field={title} />
        </div>
        <div className="font-inter text-lg text-white md:text-[2rem]">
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
