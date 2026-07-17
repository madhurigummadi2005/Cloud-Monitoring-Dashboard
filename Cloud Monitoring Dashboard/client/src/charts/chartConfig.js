import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const defaultLineOptions = (title, yLabel = "Value") => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: !!title, text: title, color: "#6b7280", font: { size: 12 } },
    tooltip: { mode: "index", intersect: false },
  },
  scales: {
    x: {
      grid: { color: "rgba(107,114,128,0.1)" },
      ticks: { color: "#9ca3af", maxTicksLimit: 8, font: { size: 10 } },
    },
    y: {
      grid: { color: "rgba(107,114,128,0.1)" },
      ticks: { color: "#9ca3af", font: { size: 10 } },
      title: { display: true, text: yLabel, color: "#9ca3af", font: { size: 10 } },
    },
  },
  interaction: { mode: "nearest", axis: "x", intersect: false },
});

export const buildLineDataset = (label, data, color) => ({
  label,
  data,
  borderColor: color,
  backgroundColor: `${color}20`,
  borderWidth: 2,
  pointRadius: 2,
  pointHoverRadius: 4,
  fill: true,
  tension: 0.4,
});

export const formatTimestamps = (datapoints) =>
  datapoints.map((d) =>
    new Date(d.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );
