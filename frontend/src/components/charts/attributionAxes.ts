// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { chartLegendAndToolbox, type getChartTheme } from "@/lib/chart-theme";

export function attributionAxes(t: ReturnType<typeof getChartTheme>, dates: string[], labels: string[]) {
  return {
    ...chartLegendAndToolbox(t, labels),
    grid: { left: 8, right: 8, top: 36, bottom: 8, containLabel: true },
    xAxis: {
      type: "category" as const,
      data: dates,
      axisLine: { lineStyle: { color: t.axisColor } },
      axisLabel: { color: t.textColor, fontSize: 10 },
    },
  };
}
