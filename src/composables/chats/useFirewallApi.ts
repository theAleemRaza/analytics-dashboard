import { useAsyncState } from "../useAsyncState";
import { timeSeries } from "../useDummyData";
import type { Options } from "highcharts";

export function useFirewallApi(days: number) {
  return useAsyncState<Options>(async () => {
    await new Promise((r) => setTimeout(r, 500));

    return {
      chart: { type: "column", height: 195 },
      title: { text: undefined },
      subtitle: { text: undefined },
      xAxis: { type: "datetime" },
      yAxis: { title: { text: "Firewall Api Call (k)" } },
      series: [
        {
          type: "column",
          data: timeSeries(days, 2, 8),
          showInLegend: false,
        },
      ],
      credits: { enabled: false },
    };
  });
}
