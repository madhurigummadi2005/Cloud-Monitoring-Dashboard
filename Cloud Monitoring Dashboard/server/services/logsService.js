const { DescribeLogGroupsCommand, FilterLogEventsCommand } = require("@aws-sdk/client-cloudwatch-logs");
const { logsClient } = require("../config/aws");
const { subHours } = require("../utils/dateUtils");

const getLogGroups = async () => {
  const { logGroups } = await logsClient.send(new DescribeLogGroupsCommand({ limit: 50 }));
  return logGroups.map((g) => ({
    name: g.logGroupName,
    retentionDays: g.retentionInDays || "Never expire",
    storedBytes: g.storedBytes,
    creationTime: g.creationTime,
  }));
};

const getRecentLogs = async (logGroupName, limit = 50) => {
  const { events } = await logsClient.send(
    new FilterLogEventsCommand({
      logGroupName,
      startTime: subHours(new Date(), 24).getTime(),
      endTime: new Date().getTime(),
      limit,
    })
  );
  return events.map((e) => ({
    message: e.message,
    timestamp: e.timestamp,
    logStreamName: e.logStreamName,
  }));
};

module.exports = { getLogGroups, getRecentLogs };
