"use client";

export default function PersonalData() {
  return (
    <>
      <div className="flex flex-col items-center gap-[18px]">
        <div className="flex h-[150px] w-[150px] items-center justify-center bg-red-500 md:h-[200px] md:w-[200px]">
          <div className="text-lg text-white">foto</div>
        </div>

        <div className="flex flex-col items-center gap-[10px]">
          <div className="text-4xl font-bold text-white">João Pedro</div>

          <div className="text-lg text-white">joaopedro@email.com</div>
        </div>

        <button className="h-[40px] w-[120px] rounded-xl border bg-white/10 text-white md:h-[49px] md:w-[141px]">
          Editar Perfil
        </button>
      </div>
    </>
  );
}
