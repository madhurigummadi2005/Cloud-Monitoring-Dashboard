const { getAllInstances } = require("../services/ec2Service");
const { getAlarms } = require("../services/cloudwatchService");
const { getAllFunctions, getLambdaInvocations } = require("../services/lambdaService");
const { getAllBuckets } = require("../services/storageService");

const getDashboardSummary = async (req, res, next) => {
  try {
    const [instances, alarms, functions, buckets] = await Promise.allSettled([
      getAllInstances(),
      getAlarms(),
      getAllFunctions(),
      getAllBuckets(),
    ]);

    const ec2 = instances.status === "fulfilled" ? instances.value : [];
    const cwAlarms = alarms.status === "fulfilled" ? alarms.value : [];
    const lambdaFns = functions.status === "fulfilled" ? functions.value : [];
    const s3Buckets = buckets.status === "fulfilled" ? buckets.value : [];

    res.json({
      success: true,
      data: {
        ec2: {
          total: ec2.length,
          running: ec2.filter((i) => i.state === "running").length,
          stopped: ec2.filter((i) => i.state === "stopped").length,
          pending: ec2.filter((i) => i.state === "pending").length,
        },
        alarms: {
          total: cwAlarms.length,
          alarm: cwAlarms.filter((a) => a.state === "ALARM").length,
          ok: cwAlarms.filter((a) => a.state === "OK").length,
          insufficient: cwAlarms.filter((a) => a.state === "INSUFFICIENT_DATA").length,
        },
        lambda: { total: lambdaFns.length },
        s3: { total: s3Buckets.length },
        lastUpdated: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getDashboardSummary };
