"use client";
import { PrismicRichText } from "@prismicio/react";
import { useGetAbout } from "@/hooks/use-get-about";
import Image from "next/image";
import { ArrowCircleRight2 } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroAbout() {
  const { title, description, firstImage, secondImage, secondDescription } =
    useGetAbout();

  return (
    <div className="mt-5 flex flex-col items-center justify-center gap-5 px-6">
      <div className="xs:text-2xl xs:w-auto mb-8 max-w-[1208px] text-center text-base leading-normal font-bold text-white md:text-5xl">
        <PrismicRichText
          field={title}
          components={{
            strong: ({ children }) => (
              <strong className="text-bar font-extrabold">{children}</strong>
            )
          }}
        />
      </div>
      <div className="flex flex-col gap-0 md:gap-10 lg:flex-row">
        <div className="relative w-full md:w-auto">
          {firstImage?.url && (
            <Image
              src={firstImage.url}
              alt={firstImage.alt || "Imagem da página sobre"}
              width={688}
              height={501}
              className="h-auto w-full rounded-lg object-cover md:h-[501px] lg:w-[688px]"
            />
          )}
          <div className="xs:-bottom-[20%] absolute -bottom-[20%] left-0 flex max-w-[40%] flex-col gap-5 sm:bottom-0">
            <div className="text-justify text-[10px] text-white sm:text-base">
              <PrismicRichText field={secondDescription} />
            </div>
            <Link href="/events">
              <Button
                className="xs:p-2 flex h-auto items-center gap-1 rounded-4xl p-1 text-xs sm:text-base"
                type="button"
              >
                Ver Eventos
                <div>
                  <ArrowCircleRight2 className="min-h-1 min-w-1 sm:min-h-6 sm:min-w-6" />
                </div>
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative mt-[100px] flex h-auto w-full flex-col justify-between gap-[38px] md:mt-0 lg:max-w-[480px]">
          <div className="xs:text-base flex text-justify text-[10px] text-white">
            <PrismicRichText field={description} />
          </div>

          {secondImage?.url && (
            <div className="relative">
              <Image
                src={secondImage.url}
                alt={secondImage.alt || "Imagem da página sobre"}
                width={480}
                height={320}
                className="h-auto w-full rounded-lg object-cover object-center md:h-[320px] lg:w-[480px]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
