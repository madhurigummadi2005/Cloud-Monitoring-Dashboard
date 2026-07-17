import { Bar } from "react-chartjs-2";
import "../charts/chartConfig";
import { defaultLineOptions, formatTimestamps } from "./chartConfig";

export default function BarChart({ title, datapoints = [], color = "#8b5cf6", yLabel, height = 200 }) {
  const labels = formatTimestamps(datapoints);
  const values = datapoints.map((d) => parseFloat(d.value?.toFixed(2) ?? 0));

  const data = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: `${color}99`,
        borderColor: color,
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  return (
    <div style={{ height }}>
      <Bar data={data} options={defaultLineOptions(null, yLabel)} />
    </div>
  );
}
