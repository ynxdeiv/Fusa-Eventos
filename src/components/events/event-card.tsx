import Image from "next/image";

export function EventCard() {
  return (
    <article className="flex flex-col gap-5">
      <Image
        src="https://images.unsplash.com/photo-1576724196706-3f23f51ea351?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="alt temporario"
        width={376}
        height={204}
        className="h-[204px] rounded-[20px] object-cover"
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col">
          <h2 className="truncate text-2xl font-bold text-white">
            Grand National Tour
          </h2>
          <span className="truncate text-xl font-normal text-white">
            Concha Acústica
          </span>
          <time
            className="text-base font-normal text-white"
            dateTime="2025-07-25T20:00"
          >
            Sexta, 25 de jul às 20:00
          </time>
        </div>

        <div className="bg-gradient-blue self-start rounded-[20px] p-[10px]">
          <span className="text-xs font-semibold text-white">Rap</span>
        </div>
      </div>
    </article>
  );
}
