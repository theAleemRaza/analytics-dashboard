import { useAsyncState } from "../useAsyncState";
import { timeSeries } from "../useDummyData";
import type { Options } from "highcharts";

export function QuiresExecuted(days: number) {
  return useAsyncState<Options>(async () => {
    await new Promise((r) => setTimeout(r, 500));

    return {
      chart: { type: "column", height: 195 },
      title: { text: undefined },
      subtitle: { text: undefined },
      xAxis: { type: "datetime" },
      yAxis: { title: { text: "Quires Executed(k)" } },
      series: [
        {
          type: "column",
          data: timeSeries(days, 2, 8),
          color: "#8BC34A",
          showInLegend: false,
        },
      ],
      credits: { enabled: false },
    };
  });
}
