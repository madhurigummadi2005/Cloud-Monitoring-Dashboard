const { getNetworkMetrics } = require("../services/cloudwatchService");

const getNetworkData = async (req, res, next) => {
  try {
    const { instanceId } = req.params;
    const data = await getNetworkMetrics(instanceId);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNetworkData };
