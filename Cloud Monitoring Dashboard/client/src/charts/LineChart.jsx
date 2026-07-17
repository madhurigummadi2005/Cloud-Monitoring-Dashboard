import { Line } from "react-chartjs-2";
import "../charts/chartConfig";
import { defaultLineOptions, buildLineDataset, formatTimestamps } from "./chartConfig";

export default function LineChart({ title, datapoints = [], color = "#3b82f6", yLabel, height = 200 }) {
  const labels = formatTimestamps(datapoints);
  const values = datapoints.map((d) => parseFloat(d.value?.toFixed(2) ?? 0));

  const data = {
    labels,
    datasets: [buildLineDataset(title, values, color)],
  };

  return (
    <div style={{ height }}>
      <Line data={data} options={defaultLineOptions(null, yLabel)} />
    </div>
  );
}
