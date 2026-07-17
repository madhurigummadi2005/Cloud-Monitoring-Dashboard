import { Line } from "react-chartjs-2";
import "../charts/chartConfig";
import { defaultLineOptions, buildLineDataset, formatTimestamps } from "./chartConfig";

export default function MultiLineChart({ title, series = [], height = 220 }) {
  const labels = series[0]?.datapoints ? formatTimestamps(series[0].datapoints) : [];

  const data = {
    labels,
    datasets: series.map((s) =>
      buildLineDataset(s.label, s.datapoints.map((d) => parseFloat(d.value?.toFixed(2) ?? 0)), s.color)
    ),
  };

  const options = {
    ...defaultLineOptions(null),
    plugins: {
      ...defaultLineOptions(null).plugins,
      legend: { display: true, labels: { color: "#9ca3af", font: { size: 11 } } },
    },
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}
