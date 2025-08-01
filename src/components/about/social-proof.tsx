"use client";
import { useGetAbout } from "@/hooks/use-get-about";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";

export function SocialProof() {
  const { thirdImage } = useGetAbout();
  const imageUrl = thirdImage?.url;

  return (
    <div className="mt-[19px] flex flex-col justify-center gap-[20px] px-6">
      <div className="mb-8 text-center text-[48px] font-bold text-white">
        Já conectamos milhares de pessoas ao que mais amam
      </div>

      <div className="relative mx-auto h-[600px] w-[1208px]">
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={thirdImage?.alt || "Imagem da página sobre"}
            fill
            className="rounded-lg object-cover"
          />
        )}

        <div className="absolute top-0 left-0 flex h-[300px] w-[416px] flex-col justify-center gap-[40px] rounded-xl text-[24px] text-white">
          <div className="font-zendots flex h-[129px] w-[376px] flex-col items-end justify-end text-[30px]">
            <span className="text-bar">
              +10 mil
              <br />
            </span>
            ingressos <br />
            vendidos
          </div>
          <div className="h-[90px] w-[376px] text-end text-[20px]">
            <p>
              Mais de 10 mil pessoas já garantiram sua entrada para eventos
              incríveis pela Fusa
            </p>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 flex h-[300px] w-[416px] flex-col items-end justify-start gap-[40px] rounded-xl text-[24px] text-white">
          <div className="font-zendots flex h-[129px] w-[376px] flex-col justify-center gap-1 text-[30px]">
            <div className="flex flex-row items-center gap-2">
              <span className="text-bar">200</span>
              <span>eventos</span>
            </div>
            <div>listados</div>
          </div>
          <div className="h-[90px] w-[376px] text-[20px]">
            <p>
              De shows intimistas a grandes festivais — e crescendo toda semana.
            </p>
          </div>
        </div>
      </div>
      <Separator className="bg-bar my-8 h-[1px] w-full" />
      <div className="text-center text-[24px] text-white">
        <h3 className="mb-8 text-center text-[48px] font-bold text-white">
          Algumas memórias têm <span className="text-bar">trilha sonora</span>
          <br />A gente só ajuda a <span className="text-bar">dar play.</span>
        </h3>
      </div>
    </div>
  );
}
