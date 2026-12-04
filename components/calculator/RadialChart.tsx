"use client";

import { useState } from "react";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { formatMoney } from "@/lib/format";

const chartConfig = {
  principal: { label: "Principal", color: "var(--chart-1)" },
  interest: { label: "Interest", color: "var(--chart-2)" },
} satisfies ChartConfig;

type Props = {
  principal: number;
  interest: number;
};

export default function RadialChart({ principal, interest }: Props) {
  const [hovered, setHovered] = useState("");

  const total = principal + interest;
  const interestPercent = Math.round((interest / total) * 100);

  const data = [{ principal: principal, interest: interest }];

  let centerTop = interestPercent + "%";
  let centerBottom = "interest";
  if (hovered === "principal") {
    centerTop = formatMoney(principal, 0);
    centerBottom = "principal";
  }
  if (hovered === "interest") {
    centerTop = formatMoney(interest, 0);
    centerBottom = "interest";
  }

  const fade = (name: string) =>
    hovered !== "" && hovered !== name ? 0.35 : 1;

  return (
    <div className="relative h-44 w-44">
      <ChartContainer config={chartConfig} className="h-full w-full">
        {/* startAngle 90 and endAngle -270 = a full circle that starts at 12 o'clock */}
        <RadialBarChart
          data={data}
          startAngle={90}
          endAngle={-270}
          innerRadius={58}
          outerRadius={82}
        >
          {/* the whole ring stands for "total" (hidden axis) */}
          <PolarAngleAxis
            type="number"
            domain={[0, total]}
            tick={false}
            axisLine={false}
          />

          <RadialBar
            dataKey="principal"
            stackId="loan"
            fill="var(--color-principal)"
            fillOpacity={fade("principal")}
            cornerRadius={4}
            onMouseEnter={() => setHovered("principal")}
            onMouseLeave={() => setHovered("")}
          />
          <RadialBar
            dataKey="interest"
            stackId="loan"
            fill="var(--color-interest)"
            fillOpacity={fade("interest")}
            cornerRadius={4}
            onMouseEnter={() => setHovered("interest")}
            onMouseLeave={() => setHovered("")}
          />
        </RadialBarChart>
      </ChartContainer>

      {/* text in the hole of the ring */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={
            "font-bold " + (centerTop.length > 10 ? "text-sm" : "text-lg")
          }
        >
          {centerTop}
        </span>
        <span className="text-muted-foreground text-xs">{centerBottom}</span>
      </div>
    </div>
  );
}
