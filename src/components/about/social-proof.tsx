"use client";
import { useGetAbout } from "@/hooks/use-get-about";
import { Separator } from "@radix-ui/react-separator";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";

export function SocialProof() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const { thirdImage } = useGetAbout();
  const imageUrl = thirdImage?.url;

  return (
    <div className="mt-[19px] flex flex-col justify-center gap-[20px] px-6">
      <div
        className={`mb-8 text-center font-bold text-white ${isMobile ? "text-[20px]" : "text-[48px]"}`}
      >
        Já conectamos milhares de pessoas ao que mais amam
      </div>

      <div
        className={`relative mx-auto ${isMobile ? "h-[190px] w-[358px]" : "h-[600px] w-[1208px]"}`}
      >
        {imageUrl && (
          <Image
            src={imageUrl}
            alt={thirdImage?.alt || "Imagem da página sobre"}
            fill
            className="rounded-lg object-cover"
          />
        )}

        <div
          className={`absolute left-0 flex flex-col justify-center rounded-xl text-white ${isMobile ? "top-0 h-[89px] w-[114px]" : "top-0 h-[300px] w-[416px] gap-[40px] text-[24px]"}`}
        >
          <div
            className={`font-zendots flex flex-col ${isMobile ? "text-end text-[10px]" : "h-[129px] w-[376px] items-end justify-end text-[30px]"}`}
          >
            <span className="text-bar">
              +10 mil
              <br />
            </span>
            ingressos <br />
            vendidos
          </div>
          <div
            className={`${isMobile ? "w-[114px] text-center text-[8px]" : "h-[90px] w-[376px] text-end text-[20px]"}`}
          >
            <p>
              Mais de 10 mil pessoas já garantiram sua entrada para eventos
              incríveis pela Fusa
            </p>
          </div>
        </div>
        <div
          className={`absolute right-0 flex flex-col justify-center rounded-xl text-white ${isMobile ? "top-24 h-[89px] w-[114px]" : "top-75 h-[300px] w-[416px] gap-[40px] text-[24px]"}`}
        >
          <div
            className={`font-zendots flex flex-col ${isMobile ? "h-fit w-[115px] text-start text-[10px]" : "h-[129px] w-[376px] items-end justify-end text-[30px]"}`}
          >
            <div className="flex flex-row items-center gap-2">
              <span className="text-bar">200</span>
              <span>eventos</span>
            </div>
            <div>listados</div>
          </div>
          <div
            className={`flex text-start ${isMobile ? "w-[114px] text-center text-[8px]" : "h-[90px] w-[376px] text-end text-[20px]"}`}
          >
            <p>
              De shows intimistas a grandes festivais — e crescendo toda semana.
            </p>
          </div>
        </div>
      </div>
      <Separator className="bg-bar my-8 h-[1px] w-full" />
      <div className="text-center text-[24px] text-white">
        <h3
          className={`mb-8 text-center font-bold text-white ${isMobile ? "text-xl" : "text-[48px]"}`}
        >
          Algumas memórias têm <span className="text-bar">trilha sonora</span>
          <br />A gente só ajuda a <span className="text-bar">dar play.</span>
        </h3>
      </div>
    </div>
  );
}
