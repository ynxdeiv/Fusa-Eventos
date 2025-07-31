"use client";
import { PrismicRichText } from "@prismicio/react";
import { useGetAbout } from "@/hooks/use-get-about";
import Image from "next/image";
import { ArrowCircleRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@radix-ui/react-separator";
export default function AboutPage() {
  const { title, description, firstImage, secondImage, secondDescription } =
    useGetAbout();

  return (
    <div className="mt-[19px] flex flex-col items-center justify-center gap-[20px] px-6">
      <div className="mb-8 text-center text-[48px] font-bold text-white">
        <PrismicRichText
          field={title}
          components={{
            strong: ({ children }) => (
              <strong className="text-bar font-extrabold">{children}</strong>
            )
          }}
        />
      </div>
      <div className="flex flex-row gap-[40px]">
        {/* Primeira imagem com botão e texto fixo */}
        <div className="relative">
          {firstImage?.url && (
            <Image
              src={firstImage.url}
              alt={firstImage.alt || "Imagem da página sobre"}
              width={688}
              height={501}
              className="h-[501px] w-[688px] rounded-lg object-cover"
            />
          )}

          <div className="absolute bottom-20 w-[300px] text-justify text-[16px] text-white">
            <PrismicRichText field={secondDescription} />
          </div>
          <Link href="/events">
            <Button className="absolute bottom-1 flex rounded-4xl">
              Ver Eventos
              <div>
                <ArrowCircleRight className="ml-2 h-5 w-5" />
              </div>
            </Button>
          </Link>
        </div>

        <div className="relative flex h-[501px] w-[480px] flex-col justify-between">
          <div className="mt-14 text-justify text-[16px] text-white">
            <PrismicRichText field={description} />
          </div>

          {secondImage?.url && (
            <div className="absolute bottom-0">
              <Image
                src={secondImage.url}
                alt={secondImage.alt || "Imagem da página sobre"}
                width={480}
                height={320}
                className="h-[320px] w-[480px] rounded-lg object-cover"
              />
            </div>
          )}
        </div>
      </div>

      <Separator className="bg-bar my-8 h-[1px] w-full" />
    </div>
  );
}
