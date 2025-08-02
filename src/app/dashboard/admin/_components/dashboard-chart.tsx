import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from "@/components/ui/chart";
import { PlatformStatisticsType } from "@/types";
import { useMediaQuery } from "react-responsive";
import { Pie, PieChart } from "recharts";

const chartConfig = {
  "Ingressos Vendidos": {
    label: "Ingressos Vendidos",
    color: "#F4B400"
  },
  "Ganhos Recebidos": {
    label: "Ganhos Recebidos",
    color: "#8E3CF7"
  },
  "Eventos Criados": {
    label: "Eventos Criados",
    color: "#0A003C"
  }
} satisfies ChartConfig;

interface DashboardChartProps {
  statistics: PlatformStatisticsType;
}

export function DashboardChart({ statistics }: DashboardChartProps) {
  const isMobile = useMediaQuery({ maxWidth: 450 });
  const innerRadius = isMobile ? 30 : 60;

  const chartData = [
    {
      name: "Ganhos Recebidos",
      value: statistics.earningsReceived,
      fill: "#8E3CF7"
    },
    {
      name: "Ingressos Vendidos",
      value: statistics.ticketsSold,
      fill: "#F4B400"
    },
    {
      name: "Eventos Criados",
      value: statistics.eventsCreated,
      fill: "#0A003C"
    }
  ];

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto flex h-full w-full flex-col items-center justify-center gap-3 rounded-xl bg-white/10 p-2"
    >
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="value" hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          labelLine={false}
          label={({ payload, ...props }) => {
            if (isMobile || payload.value === 0) return;
            return (
              <text
                cx={props.cx}
                cy={props.cy}
                x={props.x}
                y={props.y}
                textAnchor={props.textAnchor}
                dominantBaseline={props.dominantBaseline}
                fill="#fff"
                fontSize={10}
              >
                {payload.name}
              </text>
            );
          }}
          nameKey="name"
          innerRadius={innerRadius}
        />
      </PieChart>
    </ChartContainer>
  );
}
