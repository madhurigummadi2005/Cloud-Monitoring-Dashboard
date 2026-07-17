const { getAllInstances, getInstanceStatuses } = require("../services/ec2Service");

const getInstances = async (req, res, next) => {
  try {
    const [instances, statuses] = await Promise.all([getAllInstances(), getInstanceStatuses()]);
    const statusMap = Object.fromEntries(statuses.map((s) => [s.id, s]));
    const enriched = instances.map((i) => ({ ...i, health: statusMap[i.id] || null }));
    res.json({ success: true, data: enriched, count: enriched.length });
  } catch (err) {
    next(err);
  }
};

module.exports = { getInstances };
