"use client";
import { useGetAbout } from "@/hooks/use-get-about";

export function SocialProof() {
  const { thirdImage } = useGetAbout();
  const imageUrl = thirdImage?.url;

  return (
    <div className="xs:px-6 mx-auto flex max-w-[1208px] flex-col justify-center gap-5 px-0 pt-20">
      <div className="mb-8 text-center text-xl font-bold text-white md:text-[40px]">
        Já conectamos milhares de pessoas ao que mais amam
      </div>

      <div
        className="xs:max-h-[600px] xs:h-full xs:w-full mx-auto flex h-[190px] w-full flex-col justify-between bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${imageUrl}')`
        }}
      >
        <div className="flex max-w-[30%] flex-col items-end gap-3 md:gap-10">
          <p className="font-zendots xs:max-w-[300px] text-end text-[clamp(8px,2vw,16px)] text-white sm:text-[clamp(14px,2vw,36px)]">
            <span className="text-bar">+10 mil</span> ingressos vendidos
          </p>
          <p className="text-right text-[clamp(8px,1vw,12px)] text-white sm:text-[clamp(8px,1vw,24px)]">
            Mais de 10 mil pessoas já garantiram sua entrada para eventos
            incríveis pela Fusa
          </p>
        </div>

        <div className="xs:pt-7 xs:-mt-0 -mt-5 flex max-w-[30%] flex-col gap-3 self-end pt-0 md:gap-10">
          <p className="font-zendots text-[clamp(8px,2vw,16px)] text-white sm:text-[clamp(14px,2vw,36px)]">
            <span className="text-bar">200</span> eventos listados
          </p>

          <p className="text-[clamp(8px,1.5vw,24px)] break-words text-white">
            De shows intimistas a grandes festivais — e crescendo toda semana.
          </p>
        </div>
      </div>
    </div>
  );
}
