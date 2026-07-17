const { subHours, subMinutes } = require("./dateUtils");

const buildMetricQuery = (namespace, metricName, dimensions, stat = "Average", periodMinutes = 60) => ({
  Namespace: namespace,
  MetricName: metricName,
  Dimensions: dimensions,
  StartTime: subHours(new Date(), 24),
  EndTime: new Date(),
  Period: periodMinutes * 60,
  Statistics: [stat],
});

const extractDatapoints = (datapoints) =>
  datapoints
    .sort((a, b) => new Date(a.Timestamp) - new Date(b.Timestamp))
    .map((dp) => ({ timestamp: dp.Timestamp, value: dp.Average ?? dp.Sum ?? dp.Maximum ?? 0 }));

module.exports = { buildMetricQuery, extractDatapoints };
