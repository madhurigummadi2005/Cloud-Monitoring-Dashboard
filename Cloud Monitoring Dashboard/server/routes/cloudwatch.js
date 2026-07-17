const router = require("express").Router();
const { getCpuData, getAlarmsData, getMetricsList, getMetricData } = require("../controllers/cloudwatchController");
router.get("/cpu/:instanceId", getCpuData);
router.get("/alarms", getAlarmsData);
router.get("/metrics", getMetricsList);
router.get("/metric", getMetricData);
module.exports = router;
