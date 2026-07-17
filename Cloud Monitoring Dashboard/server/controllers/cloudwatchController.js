const {
  getCpuMetrics,
  getAlarms,
  getAvailableMetrics,
  getCustomMetric,
} = require("../services/cloudwatchService");

const getCpuData = async (req, res, next) => {
  try {
    const { instanceId } = req.params;
    const data = await getCpuMetrics(instanceId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getAlarmsData = async (req, res, next) => {
  try {
    const data = await getAlarms();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    next(err);
  }
};

const getMetricsList = async (req, res, next) => {
  try {
    const { namespace = "AWS/EC2" } = req.query;
    const data = await getAvailableMetrics(namespace);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getMetricData = async (req, res, next) => {
  try {
    const { namespace, metric } = req.query;
    const dimensions = req.query.dimensions ? JSON.parse(req.query.dimensions) : [];
    const data = await getCustomMetric(namespace, metric, dimensions);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCpuData, getAlarmsData, getMetricsList, getMetricData };
