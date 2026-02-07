import { useAsyncState } from "../useAsyncState";
import { timeSeries } from "../useDummyData";
import type { Options } from "highcharts";

export function useResponseTimeWorkflow(days: number) {
  return useAsyncState<Options>(async () => {
    await new Promise((r) => setTimeout(r, 500));

    return {
      chart: {
        type: "area",
        height: 195,
      },
      title: { text: undefined },
      subtitle: { text: undefined },

      xAxis: {
        type: "datetime",
      },

      yAxis: {
        title: { text: "Response Time (s)" },
      },

      plotOptions: {
        area: {
          marker: { enabled: false },
          fillOpacity: 0.15,
          lineWidth: 2,
        },
      },

      series: [
        {
          type: "area",
          data: timeSeries(days, 2, 8),
          color: "#8BC34A",
          showInLegend: false,
        },
      ],

      credits: { enabled: false },
    };
  });
}
