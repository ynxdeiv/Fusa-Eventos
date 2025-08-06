"use client";
import { useMediaQuery } from "react-responsive";

export function ValuesAbout() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  return (
    <div className="mt-[19px] flex flex-col justify-center gap-[20px] px-6">
      <div className="mb-8 text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        Nossa batida é feita de propósito
      </div>

      <div className="mx-auto flex flex-row justify-center gap-6 text-white sm:gap-8">
        <div
          className={`flex flex-col rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] ${
            isMobile
              ? "h-[100px] w-[100px] p-2 text-start"
              : "h-auto w-full p-6 sm:w-[300px] sm:p-8 md:w-[350px] lg:w-[376px]"
          }`}
        >
          <h2
            className={`font-zendots mb-2 font-bold ${isMobile ? "text-[10px]" : "text-2xl md:text-3xl lg:text-[40px]"}`}
          >
            Ritmo com propósito
          </h2>
          <p
            className={
              isMobile ? "text-[8px]" : "text-lg md:text-xl lg:text-[24px]"
            }
          >
            Fazemos tudo com alma e intenção
          </p>
        </div>

        <div
          className={`flex flex-col rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] ${
            isMobile
              ? "start h-[100px] w-[100px] p-2"
              : "h-auto w-full p-6 sm:w-[300px] sm:p-8 md:w-[350px] lg:w-[376px]"
          }`}
        >
          <h2
            className={`font-zendots mb-2 font-bold ${isMobile ? "text-[10px]" : "text-2xl md:text-3xl lg:text-[40px]"}`}
          >
            Facilidade Real
          </h2>
          <p
            className={
              isMobile ? "text-[8px]" : "text-lg md:text-xl lg:text-[24px]"
            }
          >
            Queremos que a jornada até o evento seja tão boa quanto o show
          </p>
        </div>

        <div
          className={`flex flex-col rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] ${
            isMobile
              ? "h-[100px] w-[100px] p-2 text-start"
              : "h-auto w-full p-6 sm:w-[300px] sm:p-8 md:w-[350px] lg:w-[376px]"
          }`}
        >
          <h2
            className={`font-zendots mb-2 font-bold ${isMobile ? "text-[10px]" : "text-2xl md:text-3xl lg:text-[40px]"}`}
          >
            Conexão com impacto
          </h2>
          <p
            className={
              isMobile ? "text-[8px]" : "text-lg md:text-xl lg:text-[24px]"
            }
          >
            Valorizamos a cultura e cuidamos das pessoas envolvidas nela
          </p>
        </div>
      </div>
    </div>
  );
}
