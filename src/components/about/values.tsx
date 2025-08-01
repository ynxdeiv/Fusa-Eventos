"use client";

export function ValuesAbout() {
  return (
    <div className="mt-[19px] flex flex-col justify-center gap-[20px] px-6">
      <div className="mb-8 text-center text-[48px] font-bold text-white">
        Nossa batida é feita de propósito
      </div>
      <div className="mx-auto flex w-fit flex-row gap-[40px] text-white">
        <div className="flex h-[376px] w-[376px] flex-col rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] p-[32px]">
          <h2 className="font-zendots h-[144px] w-[255px] text-[40px]">
            Ritmo com propósito
          </h2>
          <p className="h-[60px] w-[255px] text-[24px]">
            Fazemos tudo com alma e intenção
          </p>
        </div>
        <div className="flex h-[376px] w-[376px] flex-col rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] p-[32px]">
          <h2 className="font-zendots h-[144px] w-[255px] text-[40px]">
            Facilidade Real
          </h2>
          <p className="h-[60px] w-[255px] text-[24px]">
            Queremos que a jornada até o evento seja tão boa quanto o show
          </p>
        </div>
        <div className="flex h-[376px] w-[376px] flex-col gap-[32px] rounded-3xl bg-gradient-to-b from-[#0000FF] to-[#000099] p-[32px]">
          <h2 className="font-zendots h-[144px] w-[255px] text-[40px]">
            Conexão com impacto
          </h2>
          <p className="h-[60px] w-[255px] text-[24px]">
            Valorizamos a cultura e cuidamos das pessoas envolvidas nela
          </p>
        </div>
      </div>
    </div>
  );
}
