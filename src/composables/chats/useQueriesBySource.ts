import { useAsyncState } from "../useAsyncState";
import type { Options } from "highcharts";

export function useQueriesBySource() {
  return useAsyncState<Options>(async () => ({
    chart: { type: "bar", height: 235 },
    title: { text: undefined },
    subtitle: { text: undefined },
    xAxis: {
      categories: ["Slack", "Teams", "AWS", "GCP", "Oracle", "Gmail"],
    },
    yAxis: { title: { text: "" } },
    series: [
      {
        type: "bar",
        data: [171000, 21000, 7800, 2100, 987, 809],
        showInLegend: false,
      },
    ],
    credits: { enabled: false },
  }));
}
