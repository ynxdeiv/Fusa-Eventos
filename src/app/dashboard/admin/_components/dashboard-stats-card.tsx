import CountUp from "react-countup";

interface DashboardStatsCardsProps {
  label: string;
  value: number;
  moneyValue?: boolean;
}

export function DashboardStatsCards({
  label,
  value,
  moneyValue = false
}: DashboardStatsCardsProps) {
  return (
    <div className="flex h-[148px] flex-col items-center justify-center gap-3 rounded-xl bg-white/10 p-8">
      <span className="text-4xl font-bold text-white">
        {moneyValue && "$"}
        <CountUp end={value} decimal="," duration={1.5} separator="." />
      </span>
      <span className="w-[100px] text-center text-base font-normal text-white">
        {label}
      </span>
    </div>
  );
}
