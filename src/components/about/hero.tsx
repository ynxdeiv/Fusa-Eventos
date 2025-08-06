"use client";
import { PrismicRichText } from "@prismicio/react";
import { useGetAbout } from "@/hooks/use-get-about";
import Image from "next/image";
import { ArrowCircleRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@radix-ui/react-separator";
import { useMediaQuery } from "react-responsive";

export default function HeroAbout() {
  const { title, description, firstImage, secondImage, secondDescription } =
    useGetAbout();

  const isMobile = useMediaQuery({ maxWidth: 768 });
  return (
    <div className="mt-[19px] flex flex-col items-center justify-center gap-[20px] px-6">
      <div
        className={`mb-8 text-center font-bold text-white ${isMobile ? "w-[326px] text-[16px]" : "text-[48px]"}`}
      >
        <PrismicRichText
          field={title}
          components={{
            strong: ({ children }) => (
              <strong className="text-bar font-extrabold">{children}</strong>
            )
          }}
        />
      </div>
      <div className={`flex ${isMobile ? "flex-col" : "flex-row gap-[40px]"}`}>
        <div className={`relative ${isMobile ? "w-full" : "w-auto"}`}>
          {firstImage?.url && (
            <Image
              src={firstImage.url}
              alt={firstImage.alt || "Imagem da página sobre"}
              width={688}
              height={501}
              className={`rounded-lg object-cover ${isMobile ? "h-auto w-full" : "h-[501px] w-[688px]"}`}
            />
          )}
          <div
            className={`text-justify text-white ${isMobile ? "absolute bottom-8 w-[136px] text-left text-[7px]" : "absolute bottom-20 w-[300px] text-[16px]"}`}
          >
            <PrismicRichText field={secondDescription} />
          </div>
          <Link href="/events">
            <Button
              className={`absolute bottom-1 flex rounded-4xl ${isMobile ? "h-[22px] w-[73.5px] text-sm text-[8px]" : ""}`}
            >
              Ver Eventos
              <div>
                <ArrowCircleRight
                  className={` ${isMobile ? "ml-1 h-3 w-3" : "ml-2 h-5 w-5"}`}
                />
              </div>
            </Button>
          </Link>
        </div>

        <div
          className={`relative flex flex-col justify-between ${isMobile ? "w-full" : "h-[501px] w-[480px]"}`}
        >
          <div
            className={`text-justify text-white ${isMobile ? "mt-14 text-[10px]" : "mt-14 text-[16px]"}`}
          >
            <PrismicRichText field={description} />
          </div>

          {secondImage?.url && (
            <div className={`${isMobile ? "mt-8" : "absolute bottom-0"}`}>
              <Image
                src={secondImage.url}
                alt={secondImage.alt || "Imagem da página sobre"}
                width={480}
                height={320}
                className={`rounded-lg object-cover ${isMobile ? "h-auto w-full" : "h-[320px] w-[480px]"}`}
              />
            </div>
          )}
        </div>
      </div>
      <Separator className="bg-bar my-8 h-[1px] w-full" />
    </div>
  );
}
