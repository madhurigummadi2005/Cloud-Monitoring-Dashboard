const { getLogGroups, getRecentLogs } = require("../services/logsService");

const getLogs = async (req, res, next) => {
  try {
    const data = await getLogGroups();
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const getLogEvents = async (req, res, next) => {
  try {
    const { groupName } = req.params;
    const { limit = 50 } = req.query;
    const data = await getRecentLogs(decodeURIComponent(groupName), Number(limit));
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

module.exports = { getLogs, getLogEvents };
