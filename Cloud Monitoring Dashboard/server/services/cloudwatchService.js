const {
  GetMetricStatisticsCommand,
  DescribeAlarmsCommand,
  ListMetricsCommand,
} = require("@aws-sdk/client-cloudwatch");
const { cloudWatchClient } = require("../config/aws");
const { buildMetricQuery, extractDatapoints } = require("../utils/metricsHelper");
const { subHours } = require("../utils/dateUtils");

const getCpuMetrics = async (instanceId) => {
  const params = buildMetricQuery(
    "AWS/EC2",
    "CPUUtilization",
    [{ Name: "InstanceId", Value: instanceId }]
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

const getNetworkMetrics = async (instanceId) => {
  const [inData, outData] = await Promise.all([
    cloudWatchClient.send(new GetMetricStatisticsCommand(
      buildMetricQuery("AWS/EC2", "NetworkIn", [{ Name: "InstanceId", Value: instanceId }], "Average")
    )),
    cloudWatchClient.send(new GetMetricStatisticsCommand(
      buildMetricQuery("AWS/EC2", "NetworkOut", [{ Name: "InstanceId", Value: instanceId }], "Average")
    )),
  ]);
  return {
    networkIn: extractDatapoints(inData.Datapoints),
    networkOut: extractDatapoints(outData.Datapoints),
  };
};

const getDiskMetrics = async (instanceId) => {
  const params = buildMetricQuery(
    "AWS/EC2",
    "EBSReadBytes",
    [{ Name: "InstanceId", Value: instanceId }],
    "Sum"
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

const getAlarms = async () => {
  const { MetricAlarms } = await cloudWatchClient.send(new DescribeAlarmsCommand({}));
  return MetricAlarms.map((a) => ({
    name: a.AlarmName,
    state: a.StateValue,
    metric: a.MetricName,
    namespace: a.Namespace,
    description: a.AlarmDescription || "",
    updatedAt: a.StateUpdatedTimestamp,
  }));
};

const getAvailableMetrics = async (namespace) => {
  const { Metrics } = await cloudWatchClient.send(new ListMetricsCommand({ Namespace: namespace }));
  return Metrics.map((m) => ({ name: m.MetricName, namespace: m.Namespace, dimensions: m.Dimensions }));
};

const getCustomMetric = async (namespace, metricName, dimensions = []) => {
  const params = {
    ...buildMetricQuery(namespace, metricName, dimensions),
    StartTime: subHours(new Date(), 24),
    EndTime: new Date(),
  };
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

module.exports = { getCpuMetrics, getNetworkMetrics, getDiskMetrics, getAlarms, getAvailableMetrics, getCustomMetric };
