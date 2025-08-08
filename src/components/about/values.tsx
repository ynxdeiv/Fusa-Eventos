import { ValueCard } from "./value-card";

const values = [
  {
    title: "Ritmo com propósito",
    description: "Fazemos tudo com alma e intenção"
  },
  {
    title: "Facilidade Real",
    description:
      "Queremos que a jornada até o evento seja tão boa quanto o show"
  },
  {
    title: "Conexão com impacto",
    description: "Valorizamos a cultura e cuidamos das pessoas envolvidas nela"
  }
];

export function ValuesAbout() {
  return (
    <div className="xs:px-0 flex flex-col justify-center gap-20 px-5 pt-32">
      <span className="text-center text-3xl font-bold text-white sm:text-4xl md:text-5xl">
        Nossa batida é feita de propósito
      </span>

      <div className="flex flex-row justify-center gap-[12px] text-white sm:gap-8">
        {values.map((value, index) => (
          <ValueCard
            key={index}
            title={value.title}
            description={value.description}
          />
        ))}
      </div>
    </div>
  );
}
